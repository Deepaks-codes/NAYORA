// Server-side OpenWeatherMap service with 10-min caching, in-flight deduplication,
// exponential backoff retries, rate limiting, and distinct error codes.

interface CacheEntry<T> {
  data: T;
  expiresAt: number;
}

const cache = new Map<string, CacheEntry<unknown>>();
const inFlight = new Map<string, Promise<any>>();
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes (OpenWeatherMap recommended refresh)
const SEARCH_CACHE_TTL_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX = 60;
const REQUEST_TIMEOUT_MS = Number(process.env.WEATHER_TIMEOUT_MS) || 12000;

export class WeatherServiceError extends Error {
  status: number;
  code: string;
  constructor(message: string, status = 500, code = 'PROVIDER_UNAVAILABLE') {
    super(message);
    this.status = status;
    this.code = code;
  }
}

export function checkRateLimit(ip: string): void {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + 60_000 });
    return;
  }
  if (entry.count >= RATE_LIMIT_MAX) {
    throw new WeatherServiceError(
      'Too many weather requests. Please wait a minute.',
      429,
      'API_RATE_LIMIT'
    );
  }
  entry.count += 1;
}

function getApiKey(): string {
  const key = process.env.OPENWEATHER_API_KEY;
  if (!key || key === 'your-openweathermap-api-key') {
    throw new WeatherServiceError(
      'Weather service is not configured on the server (OPENWEATHER_API_KEY missing).',
      503,
      'API_KEY_MISSING'
    );
  }
  return key;
}

function getCached<T>(key: string): T | null {
  const entry = cache.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    cache.delete(key);
    return null;
  }
  return entry.data as T;
}

function setCached<T>(key: string, data: T, ttl = CACHE_TTL_MS): void {
  cache.set(key, { data, expiresAt: Date.now() + ttl });
}

async function fetchOnce(url: string): Promise<any> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    const res = await fetch(url, { signal: controller.signal });
    const text = await res.text();
    let json: any = null;
    try {
      json = JSON.parse(text);
    } catch {
      // ignore non-JSON
    }
    if (!res.ok) {
      if (res.status === 401 || res.status === 403) {
        throw new WeatherServiceError('Weather provider API key is invalid or inactive.', 502, 'API_KEY_INVALID');
      }
      if (res.status === 404) {
        throw new WeatherServiceError('Location not found. Try a nearby town or district.', 404, 'LOCATION_INVALID');
      }
      if (res.status === 429) {
        throw new WeatherServiceError('Weather provider rate limit reached.', 429, 'API_RATE_LIMIT');
      }
      throw new WeatherServiceError(
        json?.message || `Weather provider unavailable (${res.status})`,
        502,
        'PROVIDER_UNAVAILABLE'
      );
    }
    return json;
  } catch (err: any) {
    if (err instanceof WeatherServiceError) throw err;
    if (err?.name === 'AbortError') {
      throw new WeatherServiceError('Weather provider request timed out.', 504, 'PROVIDER_TIMEOUT');
    }
    throw new WeatherServiceError('Network error while reaching weather provider.', 502, 'NETWORK_ERROR');
  } finally {
    clearTimeout(timer);
  }
}

async function fetchWithRetry(url: string, retries = 2): Promise<any> {
  let lastErr: unknown;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await fetchOnce(url);
    } catch (err: any) {
      lastErr = err;
      // Do not retry auth, invalid location, or rate-limit errors
      if (
        err instanceof WeatherServiceError &&
        ['API_KEY_INVALID', 'API_KEY_MISSING', 'LOCATION_INVALID', 'API_RATE_LIMIT'].includes(err.code)
      ) {
        throw err;
      }
      if (attempt < retries) {
        await new Promise((r) => setTimeout(r, 400 * Math.pow(2, attempt)));
      }
    }
  }
  throw lastErr;
}

function withDedup<T>(key: string, fn: () => Promise<T>): Promise<T> {
  const existing = inFlight.get(key);
  if (existing) return existing;
  const promise = fn().finally(() => inFlight.delete(key));
  inFlight.set(key, promise);
  return promise;
}

function buildLocationQuery(params: { q?: string; lat?: string; lon?: string }): string {
  const { q, lat, lon } = params;
  if (lat && lon) {
    const latNum = Number(lat);
    const lonNum = Number(lon);
    if (
      Number.isNaN(latNum) ||
      Number.isNaN(lonNum) ||
      latNum < -90 ||
      latNum > 90 ||
      lonNum < -180 ||
      lonNum > 180
    ) {
      throw new WeatherServiceError('Invalid latitude or longitude.', 400, 'LOCATION_INVALID');
    }
    return `lat=${latNum}&lon=${lonNum}`;
  }
  if (q && q.trim().length >= 2) {
    return `q=${encodeURIComponent(q.trim())}`;
  }
  throw new WeatherServiceError(
    'Please provide a valid location name (q) or coordinates (lat, lon).',
    400,
    'LOCATION_INVALID'
  );
}

export async function getCurrentWeather(params: { q?: string; lat?: string; lon?: string }) {
  const apiKey = getApiKey();
  const locQuery = buildLocationQuery(params);
  const cacheKey = `current:${locQuery}`;
  const cached = getCached<any>(cacheKey);
  if (cached) return { ...cached, cached: true };

  return withDedup(cacheKey, async () => {
    const url = `https://api.openweathermap.org/data/2.5/weather?${locQuery}&units=metric&appid=${apiKey}`;
    const raw = await fetchWithRetry(url);

    const normalized = {
      provider: 'OpenWeatherMap',
      location: {
        name: raw.name,
        country: raw.sys?.country || '',
      },
      current: {
        temp_c: Math.round(raw.main?.temp * 10) / 10,
        feels_like_c: Math.round(raw.main?.feels_like * 10) / 10,
        humidity_pct: raw.main?.humidity,
        wind_speed_kmh: Math.round((raw.wind?.speed || 0) * 3.6 * 10) / 10,
        condition: raw.weather?.[0]?.main || 'Unknown',
        description: raw.weather?.[0]?.description || '',
        icon: raw.weather?.[0]?.icon || '01d',
        sunrise: raw.sys?.sunrise ? new Date(raw.sys.sunrise * 1000).toISOString() : null,
        sunset: raw.sys?.sunset ? new Date(raw.sys.sunset * 1000).toISOString() : null,
      },
      updated_at: new Date().toISOString(),
      cached: false,
    };

    setCached(cacheKey, normalized);
    return normalized;
  });
}

export async function getForecastWeather(params: { q?: string; lat?: string; lon?: string }) {
  const apiKey = getApiKey();
  const locQuery = buildLocationQuery(params);
  const cacheKey = `forecast:${locQuery}`;
  const cached = getCached<any>(cacheKey);
  if (cached) return { ...cached, cached: true };

  return withDedup(cacheKey, async () => {
    const url = `https://api.openweathermap.org/data/2.5/forecast?${locQuery}&units=metric&appid=${apiKey}`;
    const raw = await fetchWithRetry(url);

    const dailyMap = new Map<
      string,
      { temps: number[]; pops: number[]; conditions: string[]; icons: string[] }
    >();
    for (const item of raw.list || []) {
      const date = (item.dt_txt || '').split(' ')[0];
      if (!date) continue;
      if (!dailyMap.has(date)) {
        dailyMap.set(date, { temps: [], pops: [], conditions: [], icons: [] });
      }
      const bucket = dailyMap.get(date)!;
      bucket.temps.push(item.main?.temp ?? 0);
      bucket.pops.push(Math.round((item.pop ?? 0) * 100));
      bucket.conditions.push(item.weather?.[0]?.main || 'Clear');
      bucket.icons.push(item.weather?.[0]?.icon || '01d');
    }

    const daily = Array.from(dailyMap.entries())
      .slice(0, 7)
      .map(([date, b]) => ({
        date,
        min_temp_c: Math.round(Math.min(...b.temps) * 10) / 10,
        max_temp_c: Math.round(Math.max(...b.temps) * 10) / 10,
        rain_prob_pct: Math.max(...b.pops),
        condition: b.conditions[Math.floor(b.conditions.length / 2)] || b.conditions[0],
        icon: b.icons[Math.floor(b.icons.length / 2)] || b.icons[0],
      }));

    const normalized = {
      provider: 'OpenWeatherMap (5-day / 3-hour)',
      location: {
        name: raw.city?.name || '',
        country: raw.city?.country || '',
      },
      daily,
      updated_at: new Date().toISOString(),
      cached: false,
    };

    setCached(cacheKey, normalized);
    return normalized;
  });
}

export async function getHourlyWeather(params: { q?: string; lat?: string; lon?: string }) {
  const apiKey = getApiKey();
  const locQuery = buildLocationQuery(params);
  const cacheKey = `hourly:${locQuery}`;
  const cached = getCached<any>(cacheKey);
  if (cached) return { ...cached, cached: true };

  return withDedup(cacheKey, async () => {
    const url = `https://api.openweathermap.org/data/2.5/forecast?${locQuery}&units=metric&appid=${apiKey}`;
    const raw = await fetchWithRetry(url);

    const hourly = (raw.list || []).slice(0, 8).map((item: any) => ({
      time: item.dt_txt,
      temp_c: Math.round((item.main?.temp ?? 0) * 10) / 10,
      rain_prob_pct: Math.round((item.pop ?? 0) * 100),
      humidity_pct: item.main?.humidity ?? 0,
      condition: item.weather?.[0]?.main || 'Clear',
    }));

    const normalized = {
      provider: 'OpenWeatherMap (3-hour intervals)',
      location: {
        name: raw.city?.name || '',
        country: raw.city?.country || '',
      },
      hourly,
      updated_at: new Date().toISOString(),
      cached: false,
    };

    setCached(cacheKey, normalized);
    return normalized;
  });
}

export async function searchLocations(q: string) {
  const apiKey = getApiKey();
  if (!q || q.trim().length < 2) {
    throw new WeatherServiceError('Search query must be at least 2 characters.', 400, 'LOCATION_INVALID');
  }
  const cacheKey = `search:${q.trim().toLowerCase()}`;
  const cached = getCached<any>(cacheKey);
  if (cached) return cached;

  return withDedup(cacheKey, async () => {
    const url = `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(q.trim())}&limit=5&appid=${apiKey}`;
    const raw = await fetchWithRetry(url);

    const results = (Array.isArray(raw) ? raw : []).map((loc: any) => ({
      name: loc.name,
      state: loc.state || '',
      country: loc.country || '',
      lat: loc.lat,
      lon: loc.lon,
    }));

    const payload = { results };
    setCached(cacheKey, payload, SEARCH_CACHE_TTL_MS);
    return payload;
  });
}

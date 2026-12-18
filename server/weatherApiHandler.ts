import {
  checkRateLimit,
  getCurrentWeather,
  getForecastWeather,
  getHourlyWeather,
  searchLocations,
  WeatherServiceError,
} from './weatherService';

interface WeatherRequest {
  method?: string;
  url?: string;
  headers: Record<string, string | string[] | undefined>;
  socket?: { remoteAddress?: string };
}

interface WeatherResponse {
  status(code: number): WeatherResponse;
  json(body: unknown): void;
}

type WeatherEndpoint = 'current' | 'forecast' | 'hourly' | 'locations';

export async function handleWeatherApi(
  req: WeatherRequest,
  res: WeatherResponse,
  endpoint: WeatherEndpoint
): Promise<void> {
  if (req.method !== 'GET') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const url = new URL(req.url || '/', 'http://localhost');
  const forwardedFor = req.headers['x-forwarded-for'];
  const clientIp =
    (Array.isArray(forwardedFor) ? forwardedFor[0] : forwardedFor?.split(',')[0]?.trim()) ||
    req.socket?.remoteAddress ||
    'unknown';

  try {
    checkRateLimit(clientIp);

    const q = url.searchParams.get('q') || undefined;
    const lat = url.searchParams.get('lat') || undefined;
    const lon = url.searchParams.get('lon') || undefined;
    let data: unknown;

    switch (endpoint) {
      case 'current':
        data = await getCurrentWeather({ q, lat, lon });
        break;
      case 'forecast':
        data = await getForecastWeather({ q, lat, lon });
        break;
      case 'hourly':
        data = await getHourlyWeather({ q, lat, lon });
        break;
      case 'locations':
        data = await searchLocations(q || '');
        break;
    }

    res.status(200).json(data);
  } catch (error) {
    if (error instanceof WeatherServiceError) {
      res.status(error.status).json({ error: error.message, code: error.code });
      return;
    }
    res.status(500).json({ error: 'Unexpected weather service error' });
  }
}

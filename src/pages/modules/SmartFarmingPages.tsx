import React, { useCallback, useEffect, useState } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  AlertCircle,
  CloudSun,
  Compass,
  Droplets,
  MapPin,
  RefreshCw,
  Search,
  Sprout,
  Sunrise,
  Sunset,
  Wind,
} from 'lucide-react';
import { DashboardLayout } from '../../components/DashboardLayout';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';

interface CurrentWeatherData {
  provider: string;
  location: { name: string; country: string };
  current: {
    temp_c: number;
    feels_like_c: number;
    humidity_pct: number;
    wind_speed_kmh: number;
    condition: string;
    description: string;
    sunrise: string | null;
    sunset: string | null;
  };
  updated_at: string;
  cached?: boolean;
}

interface DailyForecastItem {
  date: string;
  min_temp_c: number;
  max_temp_c: number;
  rain_prob_pct: number;
  condition: string;
}

interface HourlyForecastItem {
  time: string;
  temp_c: number;
  rain_prob_pct: number;
  humidity_pct: number;
  condition: string;
}

interface LocationResult {
  name: string;
  state: string;
  country: string;
  lat: number;
  lon: number;
}

export const WeatherPage: React.FC = () => {
  const { user } = useAuth();
  const { farms } = useData();

  const defaultLocation = user?.district || farms[0]?.location?.split(',')[0] || 'Coimbatore';

  const [query, setQuery] = useState(defaultLocation);
  const [searchInput, setSearchInput] = useState('');
  const [searchResults, setSearchResults] = useState<LocationResult[]>([]);

  const [current, setCurrent] = useState<CurrentWeatherData | null>(null);
  const [daily, setDaily] = useState<DailyForecastItem[]>([]);
  const [hourly, setHourly] = useState<HourlyForecastItem[]>([]);
  const [forecastProvider, setForecastProvider] = useState('');

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<{ message: string; code?: string } | null>(null);

  const fetchWeather = useCallback(async (params: { q?: string; lat?: number; lon?: number }) => {
    setLoading(true);
    setError(null);
    const qs =
      params.lat !== undefined && params.lon !== undefined
        ? `lat=${params.lat}&lon=${params.lon}`
        : `q=${encodeURIComponent(params.q || 'Coimbatore')}`;

    try {
      const [curRes, fcRes, hrRes] = await Promise.all([
        fetch(`/api/v1/weather/current?${qs}`),
        fetch(`/api/v1/weather/forecast?${qs}`),
        fetch(`/api/v1/weather/hourly?${qs}`),
      ]);

      const curJson = await curRes.json();
      if (!curRes.ok) {
        setError({ message: curJson.error || 'Failed to load weather.', code: curJson.code });
        setLoading(false);
        return;
      }

      const fcJson = await fcRes.json();
      const hrJson = await hrRes.json();

      setCurrent(curJson);
      setDaily(fcJson.daily || []);
      setForecastProvider(fcJson.provider || curJson.provider);
      setHourly(hrJson.hourly || []);
    } catch {
      setError({ message: 'Unable to connect to the weather service. Please try again.' });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchWeather({ q: query });
  }, [query, fetchWeather]);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim().length < 2) return;
    try {
      const res = await fetch(`/api/v1/weather/locations/search?q=${encodeURIComponent(searchInput.trim())}`);
      const json = await res.json();
      if (res.ok && json.results?.length > 0) {
        setSearchResults(json.results);
      } else {
        setSearchResults([]);
        setQuery(searchInput.trim());
      }
    } catch {
      setQuery(searchInput.trim());
    }
  };

  const handleUseMyLocation = () => {
    if (!navigator.geolocation) {
      setError({ message: 'Geolocation is not supported by your browser.' });
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        fetchWeather({ lat: pos.coords.latitude, lon: pos.coords.longitude });
      },
      () => {
        setError({ message: 'Location permission denied. Search by village or district instead.' });
      }
    );
  };

  return (
    <DashboardLayout title="Weather & Smart Farming">
      <div className="space-y-6">
        {/* Search & Saved Farm Locations */}
        <div className="bg-white border border-[#E5EAE2] rounded-2xl p-4 sm:p-5 space-y-3">
          <div className="flex flex-wrap gap-3 items-center justify-between">
            <form onSubmit={handleSearch} className="flex-1 min-w-[240px] flex gap-2">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[#737D73] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="Search village, town, or district..."
                  className="w-full pl-10 pr-4 py-2 rounded-[10px] border border-[#E5EAE2] text-sm focus:outline-none focus:border-[#2F7650]"
                />
              </div>
              <button
                type="submit"
                className="px-4 py-2 rounded-[10px] bg-[#173D2B] text-white text-xs font-semibold hover:bg-[#2F7650] cursor-pointer"
              >
                Search
              </button>
            </form>

            <button
              type="button"
              onClick={handleUseMyLocation}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[10px] border border-[#E5EAE2] bg-[#F6F8F3] text-xs font-semibold text-[#173D2B] hover:bg-[#E3F2DD] cursor-pointer"
            >
              <Compass className="w-4 h-4 text-[#2F7650]" /> Use My Location
            </button>
          </div>

          {searchResults.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-1">
              {searchResults.map((loc, idx) => (
                <button
                  key={`${loc.name}-${idx}`}
                  type="button"
                  onClick={() => {
                    setSearchResults([]);
                    setSearchInput(`${loc.name}, ${loc.state}`);
                    fetchWeather({ lat: loc.lat, lon: loc.lon });
                  }}
                  className="px-3 py-1 rounded-full bg-[#E3F2DD] text-[#173D2B] text-xs font-medium hover:bg-[#2F7650] hover:text-white cursor-pointer"
                >
                  {loc.name}{loc.state ? `, ${loc.state}` : ''} ({loc.country})
                </button>
              ))}
            </div>
          )}

          {farms.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-xs font-semibold text-[#737D73]">Saved Farms:</span>
              {farms.map((f) => {
                const loc = f.location.split(',')[0].trim();
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setQuery(loc)}
                    className="px-3 py-1 rounded-full bg-[#F6F8F3] border border-[#E5EAE2] text-xs font-medium text-[#173D2B] hover:border-[#2F7650] cursor-pointer"
                  >
                    {f.name} ({loc})
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="bg-white border border-[#E5EAE2] rounded-2xl p-10 text-center text-sm text-[#737D73]">
            Loading live weather data...
          </div>
        )}

        {/* Error / Missing Config State */}
        {!loading && error && (
          <div className="bg-white border border-[#E5EAE2] rounded-2xl p-6 space-y-3">
            <div className="flex items-start gap-3 text-[#8C5E08]">
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
              <div>
                <h3 className="font-display font-semibold text-[#173D2B]">
                  {error.code === 'WEATHER_NOT_CONFIGURED'
                    ? 'Weather Service Not Configured'
                    : 'Unable to Load Weather'}
                </h3>
                <p className="text-sm text-[#535D53] mt-1">{error.message}</p>
              </div>
            </div>
            <button
              type="button"
              disabled={loading}
              onClick={() => fetchWeather({ q: query })}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[10px] bg-[#173D2B] text-white text-xs font-semibold hover:bg-[#2F7650] disabled:opacity-50 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Retry Weather</span>
            </button>
          </div>
        )}

        {/* Live Weather Content */}
        {!loading && !error && current && (
          <>
            {/* Current Weather Hero Card */}
            <div className="bg-[#173D2B] text-white rounded-2xl p-6 grid md:grid-cols-2 gap-6 items-center">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#8ED6A9] font-semibold">
                  <MapPin className="w-4 h-4" />
                  <span>
                    {current.location.name}, {current.location.country}
                  </span>
                </div>
                <div className="mt-3 flex items-baseline gap-4">
                  <span className="font-display text-5xl font-bold tabular-nums">
                    {current.current.temp_c}°C
                  </span>
                  <div>
                    <p className="text-lg font-semibold">{current.current.condition}</p>
                    <p className="text-xs text-[#DCE2D8] capitalize">
                      Feels like {current.current.feels_like_c}°C • {current.current.description}
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-[11px] text-[#DCE2D8]">
                  Provider: {forecastProvider || current.provider} • Updated{' '}
                  {new Date(current.updated_at).toLocaleTimeString()}
                  {current.cached ? ' (Cached)' : ''}
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-white/10">
                  <div className="flex items-center gap-1.5 text-xs text-[#DCE2D8]">
                    <Droplets className="w-3.5 h-3.5" /> Humidity
                  </div>
                  <p className="font-mono text-lg font-bold mt-1 tabular-nums">
                    {current.current.humidity_pct}%
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-white/10">
                  <div className="flex items-center gap-1.5 text-xs text-[#DCE2D8]">
                    <Wind className="w-3.5 h-3.5" /> Wind
                  </div>
                  <p className="font-mono text-lg font-bold mt-1 tabular-nums">
                    {current.current.wind_speed_kmh} km/h
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-white/10">
                  <div className="flex items-center gap-1.5 text-xs text-[#DCE2D8]">
                    <Sunrise className="w-3.5 h-3.5" /> Sunrise
                  </div>
                  <p className="font-mono text-sm font-semibold mt-1">
                    {current.current.sunrise
                      ? new Date(current.current.sunrise).toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit',
                        })
                      : '—'}
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-white/10">
                  <div className="flex items-center gap-1.5 text-xs text-[#DCE2D8]">
                    <Sunset className="w-3.5 h-3.5" /> Sunset
                  </div>
                  <p className="font-mono text-sm font-semibold mt-1">
                    {current.current.sunset
                      ? new Date(current.current.sunset).toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit',
                        })
                      : '—'}
                  </p>
                </div>
              </div>
            </div>

            {/* 5-Day Forecast Cards */}
            {daily.length > 0 && (
              <div className="bg-white border border-[#E5EAE2] rounded-2xl p-5">
                <h3 className="font-display text-base font-semibold text-[#173D2B] mb-4">
                  Multi-Day Forecast
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                  {daily.map((d) => (
                    <div
                      key={d.date}
                      className="p-3.5 rounded-xl bg-[#F6F8F3] border border-[#E5EAE2] text-center"
                    >
                      <p className="text-xs font-semibold text-[#173D2B]">{d.date}</p>
                      <p className="text-xs text-[#737D73] mt-1">{d.condition}</p>
                      <p className="font-mono text-sm font-bold text-[#173D2B] mt-2 tabular-nums">
                        {d.max_temp_c}° / {d.min_temp_c}°
                      </p>
                      <p className="text-[11px] text-[#2F7650] font-medium mt-1">
                        Rain: {d.rain_prob_pct}%
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Charts: Temperature Trend & Rainfall Probability */}
            {hourly.length > 0 && (
              <div className="grid lg:grid-cols-2 gap-6">
                <div className="bg-white border border-[#E5EAE2] rounded-2xl p-5">
                  <h3 className="font-display text-base font-semibold text-[#173D2B] mb-4">
                    24-Hour Temperature Trend (°C)
                  </h3>
                  <div className="h-56 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={hourly}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#E5EAE2" />
                        <XAxis
                          dataKey="time"
                          tickFormatter={(v) => v.split(' ')[1]?.slice(0, 5) || v}
                          tick={{ fontSize: 11 }}
                        />
                        <YAxis tick={{ fontSize: 11 }} />
                        <Tooltip />
                        <Area
                          type="monotone"
                          dataKey="temp_c"
                          stroke="#2F7650"
                          fill="#DCF2E4"
                          strokeWidth={2}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="bg-white border border-[#E5EAE2] rounded-2xl p-5">
                  <h3 className="font-display text-base font-semibold text-[#173D2B] mb-4">
                    Rainfall Probability (%)
                  </h3>
                  <div className="h-56 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={hourly}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#E5EAE2" />
                        <XAxis
                          dataKey="time"
                          tickFormatter={(v) => v.split(' ')[1]?.slice(0, 5) || v}
                          tick={{ fontSize: 11 }}
                        />
                        <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                        <Tooltip />
                        <Bar dataKey="rain_prob_pct" fill="#173D2B" radius={[6, 6, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            )}
          </>
        )}

        {/* Agronomic Guidance */}
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="bg-white border border-[#E5EAE2] rounded-2xl p-5">
            <Droplets className="w-5 h-5 text-[#2F7650] mb-2" />
            <h3 className="font-semibold text-[#173D2B]">Irrigation Guidance</h3>
            <p className="text-xs text-[#535D53] mt-1">
              Irrigate early morning or late evening to minimize evaporation loss.
            </p>
          </div>
          <div className="bg-white border border-[#E5EAE2] rounded-2xl p-5">
            <Sprout className="w-5 h-5 text-[#2F7650] mb-2" />
            <h3 className="font-semibold text-[#173D2B]">Soil Health</h3>
            <p className="text-xs text-[#535D53] mt-1">
              Test soil pH and NPK every season before basal fertilizer application.
            </p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export const FarmManagementPage: React.FC = () => {
  const { user } = useAuth();
  const { farms, farmCrops, addFarm, addFarmCrop } = useData();
  const [farmName, setFarmName] = useState('');
  const [area, setArea] = useState('2');
  const [soil, setSoil] = useState('Red Loam');

  const [cropName, setCropName] = useState('');
  const [cropArea, setCropArea] = useState('1');

  const handleAddFarm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!farmName.trim()) return;
    addFarm({
      user_id: user?.id || 'demo-farmer-1',
      name: farmName,
      area_acres: Number(area),
      soil_type: soil,
      irrigation_source: 'Borewell',
      location: user?.district || 'Coimbatore',
    });
    setFarmName('');
  };

  const handleAddCrop = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cropName.trim() || farms.length === 0) return;
    addFarmCrop({
      farm_id: farms[0].id,
      crop_name: cropName,
      variety: 'Standard',
      sowing_date: new Date().toISOString().split('T')[0],
      stage: 'Sowing',
      area_acres: Number(cropArea),
    });
    setCropName('');
  };

  return (
    <DashboardLayout title="My Farm & Crops">
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white border border-[#E5EAE2] rounded-2xl p-5 space-y-4">
          <h3 className="font-display text-base font-semibold text-[#173D2B]">Farm Plots</h3>
          <form onSubmit={handleAddFarm} className="flex flex-wrap gap-2">
            <input
              value={farmName}
              onChange={(e) => setFarmName(e.target.value)}
              placeholder="Plot name"
              className="flex-1 min-w-[140px] px-3 py-2 rounded-lg border border-[#E5EAE2] text-xs"
            />
            <input
              type="number"
              value={area}
              onChange={(e) => setArea(e.target.value)}
              placeholder="Acres"
              className="w-20 px-3 py-2 rounded-lg border border-[#E5EAE2] text-xs"
            />
            <input
              value={soil}
              onChange={(e) => setSoil(e.target.value)}
              placeholder="Soil"
              className="w-28 px-3 py-2 rounded-lg border border-[#E5EAE2] text-xs"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-[#173D2B] text-white text-xs font-semibold cursor-pointer"
            >
              Add Plot
            </button>
          </form>
          <div className="space-y-2.5">
            {farms.map((f) => (
              <div key={f.id} className="p-3 rounded-xl bg-[#F6F8F3] border border-[#E5EAE2] text-xs">
                <p className="font-semibold text-[#173D2B]">{f.name}</p>
                <p className="text-[#535D53] mt-0.5">
                  {f.area_acres} acres • {f.soil_type} • {f.irrigation_source}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border border-[#E5EAE2] rounded-2xl p-5 space-y-4">
          <h3 className="font-display text-base font-semibold text-[#173D2B]">Registered Crops</h3>
          <form onSubmit={handleAddCrop} className="flex flex-wrap gap-2">
            <input
              value={cropName}
              onChange={(e) => setCropName(e.target.value)}
              placeholder="Crop name (e.g. Paddy)"
              className="flex-1 min-w-[160px] px-3 py-2 rounded-lg border border-[#E5EAE2] text-xs"
            />
            <input
              type="number"
              value={cropArea}
              onChange={(e) => setCropArea(e.target.value)}
              placeholder="Acres"
              className="w-20 px-3 py-2 rounded-lg border border-[#E5EAE2] text-xs"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-[#2F7650] text-white text-xs font-semibold cursor-pointer"
            >
              Add Crop
            </button>
          </form>
          <div className="space-y-2.5">
            {farmCrops.map((c) => (
              <div
                key={c.id}
                className="p-3 rounded-xl bg-[#F6F8F3] border border-[#E5EAE2] flex justify-between items-center text-xs"
              >
                <div>
                  <p className="font-semibold text-[#173D2B]">{c.crop_name}</p>
                  <p className="text-[#535D53]">
                    {c.area_acres} acres • Sown {c.sowing_date}
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-[#DCF2E4] text-[#1F6E43] font-semibold">
                  {c.stage}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

import { defineConfig, Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import {
  checkRateLimit,
  getCurrentWeather,
  getForecastWeather,
  getHourlyWeather,
  searchLocations,
  WeatherServiceError,
} from './server/weatherService';
import {
  AiServiceError,
  checkAiRateLimit,
  generateAiReply,
} from './server/aiService';

function weatherProxyPlugin(): Plugin {
  return {
    name: 'nayora-weather-proxy',
    configureServer(server) {
      try {
        if (typeof process.loadEnvFile === 'function') {
          process.loadEnvFile('.env');
        }
      } catch {
        // .env may not exist in some environments
      }

      server.middlewares.use(async (req, res, next) => {
        if (!req.url) return next();

        if (req.url === '/api/ai/chat' && req.method === 'POST') {
          const ip = req.socket.remoteAddress || 'local';
          res.setHeader('Content-Type', 'application/json');
          let body = '';
          req.on('data', (chunk) => {
            body += chunk.toString();
          });
          req.on('end', async () => {
            try {
              checkAiRateLimit(ip);
              const parsed = JSON.parse(body || '{}');
              const reply = await generateAiReply({
                message: parsed.message,
                language: parsed.language,
                history: parsed.history,
                image: parsed.image,
              });
              res.statusCode = 200;
              res.end(JSON.stringify({ reply }));
            } catch (err: any) {
              if (err instanceof AiServiceError) {
                res.statusCode = err.status;
                res.end(JSON.stringify({ error: err.message, code: err.code }));
              } else {
                res.statusCode = 500;
                res.end(JSON.stringify({ error: 'Unexpected AI service error' }));
              }
            }
          });
          return;
        }

        if (!req.url.startsWith('/api/v1/weather/')) {
          return next();
        }

        const url = new URL(req.url, 'http://localhost');
        const pathname = url.pathname;
        const q = url.searchParams.get('q') || undefined;
        const lat = url.searchParams.get('lat') || undefined;
        const lon = url.searchParams.get('lon') || undefined;
        const ip = req.socket.remoteAddress || 'local';

        res.setHeader('Content-Type', 'application/json');

        try {
          checkRateLimit(ip);

          let data: unknown;
          if (pathname === '/api/v1/weather/current') {
            data = await getCurrentWeather({ q, lat, lon });
          } else if (pathname === '/api/v1/weather/forecast') {
            data = await getForecastWeather({ q, lat, lon });
          } else if (pathname === '/api/v1/weather/hourly') {
            data = await getHourlyWeather({ q, lat, lon });
          } else if (pathname === '/api/v1/weather/locations/search') {
            data = await searchLocations(q || '');
          } else {
            res.statusCode = 404;
            res.end(JSON.stringify({ error: 'Weather endpoint not found' }));
            return;
          }

          res.statusCode = 200;
          res.end(JSON.stringify(data));
        } catch (err: any) {
          if (err instanceof WeatherServiceError) {
            res.statusCode = err.status;
            res.end(JSON.stringify({ error: err.message, code: err.code }));
          } else {
            res.statusCode = 500;
            res.end(JSON.stringify({ error: 'Unexpected weather service error' }));
          }
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), weatherProxyPlugin()],
});

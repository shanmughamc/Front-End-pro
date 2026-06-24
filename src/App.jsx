/**
 * App.jsx — Weather Dashboard root component
 *
 * Architecture:
 *   App owns all state and API calls; child components are purely presentational.
 *   useState manages weather/forecast data, loading, and error.
 *   useEffect triggers an initial load for a default city.
 */
import { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import Forecast from './components/Forecast';

// ─── OpenWeather config ────────────────────────────────────────────────────────
// Replace with your own key from https://openweathermap.org/api
// For production, store in an .env file as VITE_OW_KEY and reference via
// import.meta.env.VITE_OW_KEY
const API_KEY = import.meta.env.VITE_OW_KEY || 'PASTE_YOUR_KEY_HERE';
const BASE = 'https://api.openweathermap.org/data/2.5';

// ─── Dynamic background themes keyed on OWM weather group IDs ─────────────────
const THEMES = {
  thunderstorm: { bg: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)', accent: '#e94560' },
  drizzle:      { bg: 'linear-gradient(135deg, #2c3e50 0%, #3498db 100%)',              accent: '#74b9ff' },
  rain:         { bg: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',              accent: '#a8d8ea' },
  snow:         { bg: 'linear-gradient(135deg, #d7e1ec 0%, #ffffff 50%, #dfe9f3 100%)', accent: '#4a90d9' },
  mist:         { bg: 'linear-gradient(135deg, #606c88 0%, #3f4c6b 100%)',              accent: '#c7d2fe' },
  clear:        { bg: 'linear-gradient(135deg, #f6d365 0%, #fda085 50%, #f093fb 100%)', accent: '#fd7b33' },
  clouds:       { bg: 'linear-gradient(135deg, #4b6cb7 0%, #182848 100%)',              accent: '#93c5fd' },
  default:      { bg: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',              accent: '#a78bfa' },
};

// Map OWM group name → our theme key
const weatherToTheme = (main = '') => {
  const m = main.toLowerCase();
  if (m === 'thunderstorm') return 'thunderstorm';
  if (m === 'drizzle')      return 'drizzle';
  if (m === 'rain')         return 'rain';
  if (m === 'snow')         return 'snow';
  if (['mist','smoke','haze','dust','fog','sand','ash','squall','tornado'].includes(m)) return 'mist';
  if (m === 'clear')        return 'clear';
  if (m === 'clouds')       return 'clouds';
  return 'default';
};

// Shape raw OWM /weather JSON → flat object used by WeatherCard
const shapeWeather = (d) => ({
  city:        d.name,
  country:     d.sys.country,
  temp:        d.main.temp,
  feelsLike:   d.main.feels_like,
  humidity:    d.main.humidity,
  windSpeed:   d.wind.speed,
  condition:   d.weather[0].main,
  description: d.weather[0].description.replace(/\b\w/g, c => c.toUpperCase()),
  icon:        d.weather[0].icon,
  sunrise:     d.sys.sunrise,
  sunset:      d.sys.sunset,
  timezone:    d.timezone,
});

// Shape raw OWM /forecast JSON → one entry per day (noon sample)
const shapeForecast = (d) => {
  // Group 3-hour intervals by date string
  const days = {};
  d.list.forEach(item => {
    const date = item.dt_txt.split(' ')[0];
    if (!days[date]) days[date] = [];
    days[date].push(item);
  });

  return Object.entries(days).slice(0, 5).map(([, items]) => {
    // Prefer the noon reading; fall back to middle of available readings
    const noon = items.find(i => i.dt_txt.includes('12:00')) || items[Math.floor(items.length / 2)];
    const temps = items.map(i => i.main.temp);
    return {
      dt:          noon.dt,
      condition:   noon.weather[0].main,
      description: noon.weather[0].description,
      icon:        noon.weather[0].icon,
      tempMax:     Math.max(...temps),
      tempMin:     Math.min(...temps),
    };
  });
};

// ─── Root component ───────────────────────────────────────────────────────────
export default function App() {
  // Core state
  const [weather, setWeather]     = useState(null);
  const [forecast, setForecast]   = useState([]);
  const [loading, setLoading]     = useState(false);
  const [error, setError]         = useState('');
  const [theme, setTheme]         = useState(THEMES.default);

  // Load a default city on mount so the page isn't blank
  // useEffect with empty dependency array → runs once after first render
  useEffect(() => {
    fetchWeather('London');
  }, []);

  // ── API fetch ──────────────────────────────────────────────────────────────
  const fetchWeather = async (city) => {
    if (!city.trim()) return;
    setLoading(true);
    setError('');

    try {
      // Parallel fetch: current weather + 5-day forecast
      const [wRes, fRes] = await Promise.all([
        fetch(`${BASE}/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`),
        fetch(`${BASE}/forecast?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`),
      ]);

      // OpenWeather returns 404 for unknown cities
      if (!wRes.ok) {
        const err = await wRes.json();
        throw new Error(err.message || 'City not found. Check the spelling and try again.');
      }

      const [wData, fData] = await Promise.all([wRes.json(), fRes.json()]);

      const shaped = shapeWeather(wData);
      setWeather(shaped);
      setForecast(shapeForecast(fData));

      // Update background theme based on weather condition
      setTheme(THEMES[weatherToTheme(shaped.condition)]);
    } catch (err) {
      // Surface user-friendly error; keep previous weather visible
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      // Always clear loading regardless of success or failure
      setLoading(false);
    }
  };

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <div
      className="app"
      style={{ background: theme.bg, '--accent': theme.accent }}
    >
      {/* Glass panel */}
      <div className="panel">
        {/* Header */}
        <header className="app-header">
          <div className="logo">
            <span className="logo-icon">⛅</span>
            <span className="logo-text">Skyline</span>
          </div>
          <p className="tagline">Real-time weather, anywhere.</p>
        </header>

        {/* Search */}
        <SearchBar onSearch={fetchWeather} loading={loading} />

        {/* Error banner */}
        {error && (
          <div className="error-banner" role="alert">
            <span>⚠️</span> {error}
          </div>
        )}

        {/* Loading skeleton */}
        {loading && !weather && (
          <div className="skeleton-wrap">
            <div className="skeleton sk-title" />
            <div className="skeleton sk-temp" />
            <div className="skeleton sk-row" />
            <div className="skeleton sk-row short" />
          </div>
        )}

        {/* Weather content */}
        {weather && !loading && (
          <>
            <WeatherCard data={weather} />
            <Forecast items={forecast} />
          </>
        )}

        {/* If still loading but old data exists, show faded card */}
        {weather && loading && (
          <div style={{ opacity: 0.4, pointerEvents: 'none' }}>
            <WeatherCard data={weather} />
          </div>
        )}

        {/* Footer */}
        <footer className="app-footer">
          Data via OpenWeatherMap · {new Date().getFullYear()}
        </footer>
      </div>
    </div>
  );
}

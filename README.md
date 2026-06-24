# ⛅ Skyline — Weather Dashboard

A modern, real-time weather app built with React + Vite, powered by OpenWeatherMap API.

## Features
- City search with recent history (localStorage)
- Current temperature, feels-like, humidity, wind speed
- Sunrise & sunset times (city-local timezone)
- 5-day forecast
- Dynamic gradient background per weather condition
- Fully responsive (mobile-first)
- Parallel API fetches for speed

## Quick Start

### 1. Get a free API key
Sign up at https://openweathermap.org/api — "Current Weather Data" free tier.

### 2. Configure
```
cp .env.example .env.local
# Paste your key as VITE_OW_KEY=...
```

### 3. Run
```
npm install && npm run dev
```

## Deploy to Vercel
```
npx vercel --prod
# Set VITE_OW_KEY as an environment variable in the Vercel dashboard
```

## Project Structure
```
src/
├── components/
│   ├── SearchBar.jsx   — Input + history dropdown
│   ├── WeatherCard.jsx — Current conditions display
│   └── Forecast.jsx    — 5-day forecast grid
├── App.jsx             — Root: state, API calls, dynamic theming
├── App.css             — All styles (glass morphism, responsive)
└── main.jsx            — React 18 createRoot entry
```

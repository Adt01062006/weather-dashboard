# WeatherVue — Live Weather Dashboard

A beautiful, real-time weather dashboard built with React + Vite. Uses the free Open-Meteo API — no API key required.

## Features

- Live weather data for any city in the world
- Current conditions — temperature, humidity, wind, pressure, visibility, UV index
- 24-hour temperature & rain probability chart
- 7-day forecast with temperature range bars
- Sunrise & sunset times
- °C / °F toggle
- Search any city with autocomplete
- Day/night theme based on local time
- Fully responsive

## Tech Stack

- React 18 + Vite
- Recharts (charts)
- Lucide React (icons)
- Open-Meteo API (free, no key needed)
- Open-Meteo Geocoding API (city search)

## Setup

```bash
git clone https://github.com/yourusername/weather-dashboard
cd weather-dashboard
npm install
npm run dev
```

Open `http://localhost:5173`

## Deploy

```bash
npm run build
```

Deploy the `dist/` folder to Vercel, Netlify, or GitHub Pages.

## API

This project uses [Open-Meteo](https://open-meteo.com/) — completely free, no API key required.

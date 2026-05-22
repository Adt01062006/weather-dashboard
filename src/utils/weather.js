const GEO_URL = 'https://geocoding-api.open-meteo.com/v1/search'
const WEATHER_URL = 'https://api.open-meteo.com/v1/forecast'

export const searchCity = async (query) => {
  const res = await fetch(`${GEO_URL}?name=${encodeURIComponent(query)}&count=5&language=en&format=json`)
  const data = await res.json()
  return data.results || []
}

export const getWeather = async (lat, lon) => {
  const params = new URLSearchParams({
    latitude: lat,
    longitude: lon,
    current: [
      'temperature_2m','relative_humidity_2m','apparent_temperature',
      'weather_code','wind_speed_10m','wind_direction_10m',
      'precipitation','surface_pressure','visibility','uv_index','is_day'
    ].join(','),
    hourly: ['temperature_2m','weather_code','precipitation_probability'].join(','),
    daily: [
      'weather_code','temperature_2m_max','temperature_2m_min',
      'precipitation_probability_max','wind_speed_10m_max','sunrise','sunset','uv_index_max'
    ].join(','),
    timezone: 'auto',
    forecast_days: 7,
    wind_speed_unit: 'kmh'
  })
  const res = await fetch(`${WEATHER_URL}?${params}`)
  return res.json()
}

export const WMO_CODES = {
  0:  { label: 'Clear Sky',         icon: '☀️' },
  1:  { label: 'Mainly Clear',      icon: '🌤️' },
  2:  { label: 'Partly Cloudy',     icon: '⛅' },
  3:  { label: 'Overcast',          icon: '☁️' },
  45: { label: 'Foggy',             icon: '🌫️' },
  48: { label: 'Icy Fog',           icon: '🌫️' },
  51: { label: 'Light Drizzle',     icon: '🌦️' },
  53: { label: 'Drizzle',           icon: '🌦️' },
  55: { label: 'Heavy Drizzle',     icon: '🌧️' },
  61: { label: 'Light Rain',        icon: '🌧️' },
  63: { label: 'Rain',              icon: '🌧️' },
  65: { label: 'Heavy Rain',        icon: '🌧️' },
  71: { label: 'Light Snow',        icon: '🌨️' },
  73: { label: 'Snow',              icon: '❄️' },
  75: { label: 'Heavy Snow',        icon: '❄️' },
  80: { label: 'Showers',           icon: '🌦️' },
  81: { label: 'Showers',           icon: '🌦️' },
  82: { label: 'Heavy Showers',     icon: '⛈️' },
  95: { label: 'Thunderstorm',      icon: '⛈️' },
  96: { label: 'Thunderstorm',      icon: '⛈️' },
  99: { label: 'Thunderstorm',      icon: '⛈️' },
}

export const getWeatherInfo = (code) => WMO_CODES[code] || { label: 'Unknown', icon: '🌡️' }

export const getWindDirection = (deg) => {
  const dirs = ['N','NE','E','SE','S','SW','W','NW']
  return dirs[Math.round(deg / 45) % 8]
}

export const formatTime = (iso) => {
  const d = new Date(iso)
  return d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
}

export const formatDay = (dateStr, i) => {
  if (i === 0) return 'Today'
  if (i === 1) return 'Tomorrow'
  return new Date(dateStr).toLocaleDateString('en-IN', { weekday: 'short' })
}

export const getUVLabel = (uv) => {
  if (uv <= 2) return { label: 'Low', color: '#34d399' }
  if (uv <= 5) return { label: 'Moderate', color: '#fbbf24' }
  if (uv <= 7) return { label: 'High', color: '#fb923c' }
  if (uv <= 10) return { label: 'Very High', color: '#f87171' }
  return { label: 'Extreme', color: '#c084fc' }
}

export const DEFAULT_CITIES = [
  { name: 'Mumbai', country: 'India', latitude: 19.076, longitude: 72.8777 },
  { name: 'Delhi',  country: 'India', latitude: 28.6139, longitude: 77.209 },
  { name: 'Pune',   country: 'India', latitude: 18.5204, longitude: 73.8567 },
]

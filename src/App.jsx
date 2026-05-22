import React, { useState, useEffect, useCallback } from 'react'
import { searchCity, getWeather, DEFAULT_CITIES } from './utils/weather'
import SearchBar from './components/SearchBar'
import CurrentWeather from './components/CurrentWeather'
import HourlyChart from './components/HourlyChart'
import WeekForecast from './components/WeekForecast'
import WeatherDetails from './components/WeatherDetails'
import './index.css'
import './App.css'

export default function App() {
  const [weather, setWeather] = useState(null)
  const [location, setLocation] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [unit, setUnit] = useState('C')

  const fetchWeather = useCallback(async (lat, lon, name, country) => {
    setLoading(true)
    setError(null)
    try {
      const data = await getWeather(lat, lon)
      setWeather(data)
      setLocation({ name, country, lat, lon })
    } catch {
      setError('Failed to fetch weather. Please try again.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    const city = DEFAULT_CITIES[2]
    fetchWeather(city.latitude, city.longitude, city.name, city.country)
  }, [])

  const handleSelect = (city) => {
    fetchWeather(city.latitude, city.longitude, city.name, city.admin1 || city.country)
  }

  const toDisplay = (tempC) => {
    if (unit === 'F') return Math.round(tempC * 9/5 + 32)
    return Math.round(tempC)
  }

  const isDay = weather?.current?.is_day === 1

  return (
    <div className={`app ${isDay ? 'day' : 'night'}`}>
      <div className="app__bg" />

      <div className="app__container">
        {/* Header */}
        <header className="app__header animate-up">
          <div className="app__brand">
            <span className="app__brand-icon">⛅</span>
            <span className="app__brand-name">WeatherVue</span>
          </div>
          <div className="app__header-right">
            <div className="unit-toggle">
              <button className={unit === 'C' ? 'active' : ''} onClick={() => setUnit('C')}>°C</button>
              <button className={unit === 'F' ? 'active' : ''} onClick={() => setUnit('F')}>°F</button>
            </div>
          </div>
        </header>

        {/* Search */}
        <div className="animate-up" style={{ animationDelay: '0.05s' }}>
          <SearchBar onSelect={handleSelect} />
        </div>

        {/* Quick cities */}
        <div className="quick-cities animate-up" style={{ animationDelay: '0.1s' }}>
          {DEFAULT_CITIES.map(c => (
            <button key={c.name} className="quick-city" onClick={() => fetchWeather(c.latitude, c.longitude, c.name, c.country)}>
              {c.name}
            </button>
          ))}
        </div>

        {error && <div className="error-msg">{error}</div>}

        {/* Main content */}
        {(loading || weather) && (
          <div className="app__grid">
            <div className="app__main">
              <CurrentWeather weather={weather} location={location} loading={loading} toDisplay={toDisplay} unit={unit} />
              <HourlyChart weather={weather} loading={loading} toDisplay={toDisplay} unit={unit} />
            </div>
            <div className="app__side">
              <WeekForecast weather={weather} loading={loading} toDisplay={toDisplay} unit={unit} />
              <WeatherDetails weather={weather} loading={loading} />
            </div>
          </div>
        )}

        {!loading && !weather && !error && (
          <div className="app__empty">
            <div className="app__empty-icon">🌍</div>
            <p>Search for a city to see the weather</p>
          </div>
        )}
      </div>
    </div>
  )
}

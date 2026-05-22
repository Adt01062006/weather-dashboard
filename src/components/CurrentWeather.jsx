import React from 'react'
import { getWeatherInfo, getWindDirection } from '../utils/weather'
import './CurrentWeather.css'

export default function CurrentWeather({ weather, location, loading, toDisplay, unit }) {
  if (loading) return (
    <div className="current skeleton" style={{ height: 260 }} />
  )
  if (!weather) return null

  const c = weather.current
  const info = getWeatherInfo(c.weather_code)
  const isDay = c.is_day === 1

  const now = new Date()
  const timeStr = now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
  const dateStr = now.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })

  return (
    <div className={`current animate-up ${isDay ? 'day' : 'night'}`}>
      <div className="current__top">
        <div className="current__location">
          <span className="current__pin">📍</span>
          <div>
            <h1 className="current__city">{location?.name}</h1>
            <p className="current__country">{location?.country}</p>
          </div>
        </div>
        <div className="current__time">
          <span className="current__clock">{timeStr}</span>
          <span className="current__date">{dateStr}</span>
        </div>
      </div>

      <div className="current__main">
        <div className="current__temp-wrap">
          <div className="current__emoji">{info.icon}</div>
          <div className="current__temp">
            {toDisplay(c.temperature_2m)}
            <span className="current__unit">°{unit}</span>
          </div>
        </div>
        <div className="current__info">
          <p className="current__condition">{info.label}</p>
          <p className="current__feels">Feels like {toDisplay(c.apparent_temperature)}°{unit}</p>
          <div className="current__badges">
            <span className="current__badge">
              💧 {c.relative_humidity_2m}%
            </span>
            <span className="current__badge">
              💨 {Math.round(c.wind_speed_10m)} km/h {getWindDirection(c.wind_direction_10m)}
            </span>
            <span className="current__badge">
              🌧 {c.precipitation} mm
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

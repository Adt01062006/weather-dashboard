import React from 'react'
import { getWeatherInfo, formatDay } from '../utils/weather'
import './WeekForecast.css'

export default function WeekForecast({ weather, loading, toDisplay, unit }) {
  if (loading) return (
    <div className="week-card skeleton" style={{ height: 320 }} />
  )
  if (!weather) return null

  const days = weather.daily.time.map((d, i) => ({
    day: formatDay(d, i),
    icon: getWeatherInfo(weather.daily.weather_code[i]).icon,
    label: getWeatherInfo(weather.daily.weather_code[i]).label,
    max: toDisplay(weather.daily.temperature_2m_max[i]),
    min: toDisplay(weather.daily.temperature_2m_min[i]),
    rain: weather.daily.precipitation_probability_max[i],
    wind: Math.round(weather.daily.wind_speed_10m_max[i]),
  }))

  const maxTemp = Math.max(...days.map(d => d.max))
  const minTemp = Math.min(...days.map(d => d.min))

  return (
    <div className="week-card animate-up">
      <h3 className="week-card__title">7-Day Forecast</h3>
      <div className="week-list">
        {days.map((d, i) => (
          <div key={i} className={`week-row ${i === 0 ? 'today' : ''}`}>
            <span className="week-row__day">{d.day}</span>
            <span className="week-row__icon">{d.icon}</span>
            <div className="week-row__bar-wrap">
              <span className="week-row__min">{d.min}°</span>
              <div className="week-row__bar">
                <div
                  className="week-row__bar-fill"
                  style={{
                    left: `${((d.min - minTemp) / (maxTemp - minTemp)) * 100}%`,
                    right: `${100 - ((d.max - minTemp) / (maxTemp - minTemp)) * 100}%`,
                  }}
                />
              </div>
              <span className="week-row__max">{d.max}°</span>
            </div>
            <span className="week-row__rain">💧{d.rain}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}

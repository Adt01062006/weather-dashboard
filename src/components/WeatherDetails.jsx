import React from 'react'
import { getUVLabel, formatTime } from '../utils/weather'
import './WeatherDetails.css'

const DetailCard = ({ icon, label, value, sub, accent }) => (
  <div className="detail-card" style={{ '--accent': accent || 'var(--blue)' }}>
    <div className="detail-card__icon">{icon}</div>
    <div className="detail-card__body">
      <span className="detail-card__label">{label}</span>
      <span className="detail-card__value">{value}</span>
      {sub && <span className="detail-card__sub">{sub}</span>}
    </div>
  </div>
)

export default function WeatherDetails({ weather, loading }) {
  if (loading) return (
    <div className="details-card skeleton" style={{ height: 280 }} />
  )
  if (!weather) return null

  const c = weather.current
  const d = weather.daily
  const uv = getUVLabel(c.uv_index)

  return (
    <div className="details-card animate-up">
      <h3 className="details-card__title">Weather Details</h3>
      <div className="details-grid">
        <DetailCard icon="🌡️" label="Pressure" value={`${Math.round(c.surface_pressure)} hPa`} accent="var(--purple)" />
        <DetailCard icon="👁️" label="Visibility" value={`${Math.round(c.visibility / 1000)} km`} accent="var(--cyan)" />
        <DetailCard icon="☀️" label="UV Index" value={c.uv_index} sub={uv.label} accent={uv.color} />
        <DetailCard icon="💧" label="Humidity" value={`${c.relative_humidity_2m}%`} accent="var(--blue)" />
        <DetailCard icon="🌅" label="Sunrise" value={formatTime(d.sunrise[0])} accent="var(--orange)" />
        <DetailCard icon="🌇" label="Sunset" value={formatTime(d.sunset[0])} accent="var(--purple)" />
      </div>
    </div>
  )
}

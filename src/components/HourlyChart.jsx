import React from 'react'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { getWeatherInfo } from '../utils/weather'
import './HourlyChart.css'

const CustomTooltip = ({ active, payload, label, unit }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="chart-tooltip">
      <p className="chart-tooltip__time">{label}</p>
      <p className="chart-tooltip__temp">{payload[0]?.value}°{unit}</p>
      {payload[1] && <p className="chart-tooltip__rain">💧 {payload[1].value}%</p>}
    </div>
  )
}

export default function HourlyChart({ weather, loading, toDisplay, unit }) {
  if (loading) return <div className="hourly-card skeleton" style={{ height: 200 }} />
  if (!weather) return null

  const now = new Date()
  const currentHour = now.getHours()

  const hours = weather.hourly.time
    .map((t, i) => ({
      time: new Date(t),
      temp: weather.hourly.temperature_2m[i],
      rain: weather.hourly.precipitation_probability[i],
      code: weather.hourly.weather_code[i],
    }))
    .filter(h => h.time >= now)
    .slice(0, 24)

  const data = hours.map(h => ({
    label: h.time.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
    temp: toDisplay(h.temp),
    rain: h.rain,
    icon: getWeatherInfo(h.code).icon,
  }))

  return (
    <div className="hourly-card animate-up">
      <h3 className="hourly-card__title">24-Hour Forecast</h3>
      <ResponsiveContainer width="100%" height={160}>
        <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="tempGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#4a9eff" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#4a9eff" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="rainGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#00d4ff" stopOpacity={0.2} />
              <stop offset="95%" stopColor="#00d4ff" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
          <XAxis dataKey="label" tick={{ fill: '#8892a4', fontSize: 11 }} tickLine={false} axisLine={false} interval={3} />
          <YAxis tick={{ fill: '#8892a4', fontSize: 11 }} tickLine={false} axisLine={false} />
          <Tooltip content={<CustomTooltip unit={unit} />} />
          <Area type="monotone" dataKey="temp" stroke="#4a9eff" strokeWidth={2} fill="url(#tempGrad)" name="temp" />
          <Area type="monotone" dataKey="rain" stroke="#00d4ff" strokeWidth={1.5} fill="url(#rainGrad)" name="rain" strokeDasharray="4 2" />
        </AreaChart>
      </ResponsiveContainer>
      <div className="hourly-legend">
        <span><span style={{background:'#4a9eff'}} />Temperature</span>
        <span><span style={{background:'#00d4ff'}} />Rain %</span>
      </div>
    </div>
  )
}

import React, { useState, useRef, useEffect } from 'react'
import { searchCity } from '../utils/weather'
import './SearchBar.css'

export default function SearchBar({ onSelect }) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [open, setOpen] = useState(false)
  const timer = useRef(null)
  const ref = useRef(null)

  useEffect(() => {
    const handler = (e) => { if (!ref.current?.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const handleChange = (e) => {
    const val = e.target.value
    setQuery(val)
    clearTimeout(timer.current)
    if (val.length < 2) { setResults([]); setOpen(false); return }
    timer.current = setTimeout(async () => {
      setLoading(true)
      try {
        const data = await searchCity(val)
        setResults(data)
        setOpen(true)
      } finally {
        setLoading(false)
      }
    }, 350)
  }

  const handleSelect = (city) => {
    setQuery(`${city.name}, ${city.country}`)
    setOpen(false)
    onSelect(city)
  }

  return (
    <div className="search" ref={ref}>
      <div className="search__input-wrap">
        <span className="search__icon">🔍</span>
        <input
          type="text"
          className="search__input"
          placeholder="Search city... (e.g. Mumbai, London, New York)"
          value={query}
          onChange={handleChange}
          onFocus={() => results.length > 0 && setOpen(true)}
        />
        {loading && <span className="search__spinner" />}
      </div>

      {open && results.length > 0 && (
        <div className="search__dropdown">
          {results.map((city, i) => (
            <button key={i} className="search__result" onClick={() => handleSelect(city)}>
              <span className="search__result-icon">📍</span>
              <div>
                <span className="search__result-name">{city.name}</span>
                <span className="search__result-meta">
                  {[city.admin1, city.country].filter(Boolean).join(', ')}
                </span>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

import { weatherIcons } from '../constants/weatherConfig'
import { formatTemperature } from '../utils/weatherHelpers'

export default function HourlyForecast({ hourly, unit, language }) {
  if (!hourly || !hourly.time) return null

  const now = new Date()
  const startIndex = hourly.time.findIndex((timeStr) => new Date(timeStr) >= now)
  const start = startIndex === -1 ? 0 : startIndex

  const next24Hours = hourly.time.slice(start, start + 24).map((timeStr, idx) => {
    const actualIndex = start + idx
    const hourLabel = timeStr.split('T')[1]
    return {
      time: idx === 0 ? (language === 'vi' ? 'Bây giờ' : 'Now') : hourLabel,
      temp: hourly.temperature_2m[actualIndex],
      code: hourly.weather_code[actualIndex],
    }
  })

  return (
    <section className="hourly-card">
      <h2>{language === 'vi' ? 'Dự báo theo giờ' : 'Hourly Forecast'}</h2>

      <div className="hourly-list">
        {next24Hours.map((item, index) => (
          <article className="hourly-item" key={index}>
            <span className="hourly-time">{item.time}</span>
            <span className="hourly-icon">{weatherIcons[item.code] || '🌤️'}</span>
            <strong className="hourly-temp">{formatTemperature(item.temp, unit)}</strong>
          </article>
        ))}
      </div>
    </section>
  )
}
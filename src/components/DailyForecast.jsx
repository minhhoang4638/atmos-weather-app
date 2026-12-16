import { weatherIcons } from '../constants/weatherConfig'
import { formatTemperature } from '../utils/weatherHelpers'

export default function DailyForecast({ forecast, unit, language, t }) {
  if (!forecast) return null

  return (
    <section className="forecast-card">
      <h2>{t.forecastTitle}</h2>

      <div className="forecast-list">
        {forecast.time.map((date, index) => (
          <article className="forecast-day" key={date}>
            <p className="forecast-date">
              {new Date(`${date}T00:00:00`).toLocaleDateString(
                language === 'vi' ? 'vi-VN' : 'en-US',
                {
                  weekday: 'short',
                  day: 'numeric',
                  month: 'short',
                }
              )}
            </p>
            <div className="forecast-icon">
              {weatherIcons[forecast.weather_code[index]] || '🌤️'}
            </div>
            <p className="forecast-temps">
              <strong title={t.high}>
                {formatTemperature(forecast.temperature_2m_max[index], unit)}
              </strong>
              <span className="temp-divider"> / </span>
              <span className="temp-low" title={t.low}>
                {formatTemperature(forecast.temperature_2m_min[index], unit)}
              </span>
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}
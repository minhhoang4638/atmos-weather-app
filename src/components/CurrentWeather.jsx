import {
  weatherDescriptions,
  weatherDescriptionsEn,
  weatherIcons,
} from '../constants/weatherConfig'
import { formatTemperature } from '../utils/weatherHelpers'

export default function CurrentWeather({
  cityName,
  weather,
  weatherTheme,
  unit,
  language,
  isFavorite,
  onToggleFavorite,
  t,
}) {
  const weatherCode = weather?.weather_code
  const weatherDescription = !weather
    ? t.noWeather
    : (language === 'en' ? weatherDescriptionsEn : weatherDescriptions)[weatherCode] ||
      t.noDescription
  const weatherIcon = weatherIcons[weatherCode] || '🌤️'

  return (
    <section className={`weather-card ${weatherTheme}`}>
      <div className="weather-heading">
        <div>
          <h2>{cityName}</h2>
          <button
            type="button"
            className="favorite-button"
            onClick={onToggleFavorite}
            disabled={!weather}
          >
            {isFavorite ? t.savedFavorite : t.addFavorite}
          </button>
          <p>{weatherDescription}</p>
        </div>

        <div className="weather-icon">{weatherIcon}</div>
      </div>

      <p className="temperature">{formatTemperature(weather?.temperature_2m, unit)}</p>

      <div className="weather-details">
        <p>
          <span>{t.wind}</span>
          <strong>{weather ? `${Math.round(weather.wind_speed_10m)} km/h` : '-- km/h'}</strong>
        </p>
        <p>
          <span>{t.humidity}</span>
          <strong>{weather ? `${weather.relative_humidity_2m}%` : '--%'}</strong>
        </p>
        <p>
          <span>{t.feelsLike}</span>
          <strong>{formatTemperature(weather?.apparent_temperature, unit)}</strong>
        </p>
      </div>
    </section>
  )
}
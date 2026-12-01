import { useEffect, useState } from 'react'
import './App.css'

const weatherDescriptions = {
  0: 'Trời quang',
  1: 'Trời khá quang',
  2: 'Ít mây',
  3: 'Nhiều mây',
  45: 'Sương mù',
  51: 'Mưa phùn',
  61: 'Mưa nhẹ',
  63: 'Mưa vừa',
  65: 'Mưa to',
  80: 'Mưa rào nhẹ',
  81: 'Mưa rào vừa',
  82: 'Mưa rào lớn',
  95: 'Dông',
}
const weatherDescriptionsEn = {
  0: 'Clear sky',
  1: 'Mainly clear',
  2: 'Partly cloudy',
  3: 'Overcast',
  45: 'Fog',
  51: 'Drizzle',
  61: 'Light rain',
  63: 'Moderate rain',
  65: 'Heavy rain',
  80: 'Slight rain showers',
  81: 'Moderate rain showers',
  82: 'Heavy rain showers',
  95: 'Thunderstorm',
}
const weatherIcons = {
  0: '☀️',
  1: '🌤️',
  2: '⛅',
  3: '☁️',
  45: '🌫️',
  48: '🌫️',
  51: '🌦️',
  53: '🌦️',
  55: '🌧️',
  61: '🌧️',
  63: '🌧️',
  65: '🌧️',
  80: '🌦️',
  81: '🌧️',
  82: '⛈️',
  95: '⛈️',
  96: '⛈️',
  99: '⛈️',
}
const weatherThemes = {
  0: 'sunny',
  1: 'sunny',
  2: 'cloudy',
  3: 'cloudy',
  45: 'cloudy',
  48: 'cloudy',
  51: 'rainy',
  53: 'rainy',
  55: 'rainy',
  61: 'rainy',
  63: 'rainy',
  65: 'rainy',
  80: 'rainy',
  81: 'rainy',
  82: 'stormy',
  95: 'stormy',
  96: 'stormy',
  99: 'stormy',
}
const translations = {
  vi: {
    description: 'Thời tiết hôm nay, thật dễ theo dõi.',
    inputPlaceholder: 'Nhập tên thành phố',
    search: 'Tìm thời tiết',
    loading: 'Đang tải...',
    requiredCity: 'Vui lòng nhập tên thành phố.',
    cityNotFound: 'Không tìm thấy thành phố này.',
    serviceError: 'Không kết nối được dịch vụ thời tiết.',
    noWeather: 'Nhập thành phố để xem thời tiết',
    noDescription: 'Chưa có mô tả',
    forecastTitle: 'Dự báo 5 ngày',
    high: 'Cao',
    low: 'Thấp',
    wind: 'Tốc độ gió',
    humidity: 'Độ ẩm',
    feelsLike: 'Cảm giác như',
    favorites: 'Thành phố yêu thích',
    addFavorite: '♡ Thêm yêu thích',
    savedFavorite: '♥ Đã yêu thích',
    weatherData: 'Dữ liệu thời tiết từ',
    cityLabel: 'Thành phố',
  },
  en: {
    description: 'Today’s weather, easy to follow.',
    inputPlaceholder: 'Enter a city name',
    search: 'Search weather',
    loading: 'Loading...',
    requiredCity: 'Please enter a city name.',
    cityNotFound: 'City not found.',
    serviceError: 'Could not connect to the weather service.',
    noWeather: 'Enter a city to see the weather',
    noDescription: 'No description available',
    forecastTitle: '5-Day Forecast',
    high: 'High',
    low: 'Low',
    wind: 'Wind speed',
    humidity: 'Humidity',
    feelsLike: 'Feels like',
    favorites: 'Favorite cities',
    addFavorite: '♡ Add to favorites',
    savedFavorite: '♥ Favorited',
    weatherData: 'Weather data from',
    cityLabel: 'City',
  },
}
function App() {
  const [city, setCity] = useState('')
  const [searchedCity, setSearchedCity] = useState('Ho Chi Minh City')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [weather, setWeather] = useState(null)
  const [dailyForecast, setDailyForecast] = useState(null)
  const [unit, setUnit] = useState('C')
  const [language, setLanguage] = useState('vi')
  const t = translations[language]
  function formatTemperature(value) {
  if (value == null) return `--°${unit}`

  const converted = unit === 'F' ? (value * 9) / 5 + 32 : value
  return `${Math.round(converted)}°${unit}`
}
const [favorites, setFavorites] = useState(() => {
  return JSON.parse(localStorage.getItem('atmos-favorites') || '[]')
})
useEffect(() => {
  localStorage.setItem('atmos-favorites', JSON.stringify(favorites))
}, [favorites])
function toggleFavorite() {
  if (!weather) return

  setFavorites((currentFavorites) =>
    currentFavorites.includes(searchedCity)
      ? currentFavorites.filter((name) => name !== searchedCity)
      : [...currentFavorites, searchedCity]
  )
}
  async function handleSearch(cityToSearch = city) {
  const cityName = cityToSearch.trim()

  if (!cityName) {
    setError('Vui lòng nhập tên thành phố.')
    return
  }

  setError('')
  setLoading(true)

  try {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&language=${language}&format=json`
    const response = await fetch(url)
    if (!response.ok) {
  throw new Error('Không lấy được thông tin thành phố.')
}
    const data = await response.json()

    if (!data.results || data.results.length === 0) {
      setError('Không tìm thấy thành phố này.')
      return
    }

    const place = data.results[0]
    setSearchedCity(place.name)

    
    const forecastUrl =
  `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}` +
  `&longitude=${place.longitude}` +
  `&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m` +
  `&daily=weather_code,temperature_2m_max,temperature_2m_min&forecast_days=5` +
`&timezone=auto`

const forecastResponse = await fetch(forecastUrl)
if (!forecastResponse.ok) {
  throw new Error('Không lấy được dữ liệu thời tiết.')
}
const forecastData = await forecastResponse.json()

setWeather(forecastData.current)
setDailyForecast(forecastData.daily)
  } catch {
    setError('Không kết nối được dịch vụ thời tiết.')
  } finally {
    setLoading(false)
  }
}
  return (
    <main className="app">
     <h1 className="app-title">Atmos</h1>
      <p className="app-description">{t.description}</p>
      
<form
  className="search-form"
  onSubmit={(event) => {
    event.preventDefault()
    handleSearch()
  }}
>
  <input
    className="city-input"
    type="text"
    placeholder={t.inputPlaceholder}
    value={city}
    onChange={(event) => setCity(event.target.value)}
  />

  <div className="search-actions">
    <div className="unit-toggle">
      <button
        type="button"
        className={unit === 'C' ? 'active' : ''}
        aria-pressed={unit === 'C'}
        onClick={() => setUnit('C')}
      >
        °C
      </button>

      <button
        type="button"
        className={unit === 'F' ? 'active' : ''}
        aria-pressed={unit === 'F'}
        onClick={() => setUnit('F')}
      >
        °F
      </button>
    </div>

    <div className="language-toggle">
      <button
        type="button"
        className={language === 'vi' ? 'active' : ''}
        aria-pressed={language === 'vi'}
        onClick={() => setLanguage('vi')}
      >
        VI
      </button>

      <button
        type="button"
        className={language === 'en' ? 'active' : ''}
        aria-pressed={language === 'en'}
        onClick={() => setLanguage('en')}
      >
        EN
      </button>
    </div>

    <button
      className="search-button"
      type="submit"
      disabled={loading}
    >
      {loading ? t.loading : t.search}
    </button>
  </div>
</form>
    

   {favorites.length > 0 && (
  <section className="favorites-card">
    <h2>{t.favorites}</h2>

    <div className="favorites-list">
      {favorites.map((favoriteCity) => (
        <button
          type="button"
          key={favoriteCity}
          disabled={loading}
          onClick={() => {
            setCity(favoriteCity)
            handleSearch(favoriteCity)
          }}
        >
          {favoriteCity}
        </button>
      ))}
    </div>
  </section>
)}
   {error && <p className="error-message">{error}</p>}
   <section
  className={`weather-card ${
    weather ? weatherThemes[weather.weather_code] || 'cloudy' : 'cloudy'
  }`}
>
  <div className="weather-heading">
    <div>
      <h2>{searchedCity}</h2>
      <button
  type="button"
  className="favorite-button"
  onClick={toggleFavorite}
  disabled={!weather}
>
  {favorites.includes(searchedCity) ? t.savedFavorite : t.addFavorite}
</button>
      <p>
        {weather
  ? language === 'en'
    ? weatherDescriptionsEn[weather.weather_code] || t.noDescription
    : weatherDescriptions[weather.weather_code] || t.noDescription
  : t.noWeather}
      </p>
    </div>

    <div className="weather-icon">
      {weather ? weatherIcons[weather.weather_code] || '🌤️' : '🌤️'}
    </div>
  </div>

  <p className="temperature">
    {formatTemperature(weather?.temperature_2m)}
  </p>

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
      <strong>{formatTemperature(weather?.apparent_temperature)}</strong>
    </p>
  </div>
</section>
{dailyForecast && (
  <section className="forecast-card">
    <h2>{t.forecastTitle}</h2>

    <div className="forecast-list">
      {dailyForecast.time.map((date, index) => (
        <article className="forecast-day" key={date}>
          <p className="forecast-date">
            {new Date(`${date}T00:00:00`).toLocaleDateString(language === 'vi' ? 'vi-VN' : 'en-US', {
              weekday: 'short',
              day: 'numeric',
              month: 'short',
            })}
          </p>
          <div className="forecast-icon">
          {weatherIcons[dailyForecast.weather_code[index]] || '🌤️'}
        </div>
          <p>
            {t.high}: {formatTemperature(dailyForecast.temperature_2m_max[index])}
          </p>
          <p>
            {t.low}: {formatTemperature(dailyForecast.temperature_2m_min[index])}
          </p>
        </article>
      ))}
    </div>
  </section>
)}
<footer className="app-footer">
  {t.weatherData}{' '}
  <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">
    Open-Meteo
  </a>
</footer>
    </main>
  )
}

export default App
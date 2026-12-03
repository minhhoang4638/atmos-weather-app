import { useEffect, useState } from 'react'
import './App.css'

const weatherDescriptions = {
  0: 'Trời quang',
  1: 'Trời khá quang',
  2: 'Ít mây',
  3: 'Nhiều mây',
  45: 'Sương mù',
  48: 'Sương mù đọng muối',
  51: 'Mưa phùn',
  53: 'Mưa phùn vừa',
  55: 'Mưa phùn dày',
  61: 'Mưa nhẹ',
  63: 'Mưa vừa',
  65: 'Mưa to',
  80: 'Mưa rào nhẹ',
  81: 'Mưa rào vừa',
  82: 'Mưa rào lớn',
  95: 'Dông',
  96: 'Dông kèm mưa đá nhẹ',
  99: 'Dông kèm mưa đá lớn',
}

const weatherDescriptionsEn = {
  0: 'Clear sky',
  1: 'Mainly clear',
  2: 'Partly cloudy',
  3: 'Overcast',
  45: 'Fog',
  48: 'Depositing rime fog',
  51: 'Drizzle',
  53: 'Moderate drizzle',
  55: 'Dense drizzle',
  61: 'Light rain',
  63: 'Moderate rain',
  65: 'Heavy rain',
  80: 'Slight rain showers',
  81: 'Moderate rain showers',
  82: 'Heavy rain showers',
  95: 'Thunderstorm',
  96: 'Thunderstorm with slight hail',
  99: 'Thunderstorm with heavy hail',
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
    clothingTitle: 'Gợi ý trang phục',
    clothingRain: 'Trời có thể mưa — nên mang ô và mặc áo mưa.',
    clothingHot: 'Trời nóng — chọn quần áo mỏng, thoáng mát và đội mũ.',
    clothingWarm: 'Thời tiết dễ chịu — quần áo nhẹ là phù hợp.',
    clothingCool: 'Trời hơi mát — nên mang theo áo khoác mỏng.',
    clothingCold: 'Trời lạnh — hãy mặc áo ấm và giữ ấm cơ thể.',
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
    clothingTitle: 'What to wear',
    clothingRain: 'Rain is possible — bring an umbrella and wear a raincoat.',
    clothingHot: 'It is hot — choose light, breathable clothes and wear a hat.',
    clothingWarm: 'The weather is mild — light clothing should be comfortable.',
    clothingCool: 'It is cool — bring a light jacket.',
    clothingCold: 'It is cold — wear warm clothes and keep cozy.',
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
  const [currentPlace, setCurrentPlace] = useState(null)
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
    try {
      const saved = JSON.parse(localStorage.getItem('atmos-favorites') || '[]')
      return Array.isArray(saved) ? saved : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem('atmos-favorites', JSON.stringify(favorites))
  }, [favorites])

  useEffect(() => {
    handleSearch('Ho Chi Minh City')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function isCurrentCityFavorite() {
    if (!currentPlace) return false
    return favorites.some((fav) =>
      typeof fav === 'string'
        ? fav === searchedCity
        : fav.id === currentPlace.id
    )
  }

  function toggleFavorite() {
    if (!weather || !currentPlace) return

    setFavorites((currentFavorites) => {
      const exists = currentFavorites.some((fav) =>
        typeof fav === 'string'
          ? fav === searchedCity
          : fav.id === currentPlace.id
      )

      if (exists) {
        return currentFavorites.filter((fav) =>
          typeof fav === 'string'
            ? fav !== searchedCity
            : fav.id !== currentPlace.id
        )
      }

      return [
        ...currentFavorites,
        {
          id: currentPlace.id,
          name: currentPlace.name,
          latitude: currentPlace.latitude,
          longitude: currentPlace.longitude,
        },
      ]
    })
  }

  async function fetchWeatherByCoords(place) {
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

    setCurrentPlace(place)
    setSearchedCity(place.name)
    setWeather(forecastData.current)
    setDailyForecast(forecastData.daily)
  }

  async function handleSearch(cityToSearch = city) {
    const cityName = cityToSearch.trim()

    if (!cityName) {
      setError(t.requiredCity)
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
        setError(t.cityNotFound)
        return
      }

      const place = data.results[0]
      await fetchWeatherByCoords(place)
    } catch {
      setError(t.serviceError)
    } finally {
      setLoading(false)
    }
  }

  async function handleSelectFavorite(fav) {
    if (typeof fav === 'string') {
      setCity(fav)
      await handleSearch(fav)
      return
    }

    setCity(fav.name)
    setError('')
    setLoading(true)

    try {
      await fetchWeatherByCoords(fav)
    } catch {
      setError(t.serviceError)
    } finally {
      setLoading(false)
    }
  }

  const weatherCode = weather?.weather_code
  const weatherDescription = !weather
    ? t.noWeather
    : (language === 'en' ? weatherDescriptionsEn : weatherDescriptions)[weatherCode] ||
      t.noDescription
  const weatherIcon = weatherIcons[weatherCode] || '🌤️'
  const weatherTheme = weatherThemes[weatherCode] || 'cloudy'
  const feelsLikeC = weather?.apparent_temperature ?? weather?.temperature_2m
  const wetWeatherCodes = [51, 53, 55, 61, 63, 65, 80, 81, 82, 95, 96, 99]

  const clothingSuggestion = !weather
    ? ''
    : wetWeatherCodes.includes(weatherCode)
      ? t.clothingRain
      : feelsLikeC >= 30
        ? t.clothingHot
        : feelsLikeC >= 22
          ? t.clothingWarm
          : feelsLikeC >= 15
            ? t.clothingCool
            : t.clothingCold

  return (
    <main className={`app weather-${weatherTheme}`}>
      <div className="top-controls">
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
      </div>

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

        <button
          className="search-button"
          type="submit"
          disabled={loading}
        >
          {loading ? t.loading : t.search}
        </button>
      </form>

      {favorites.length > 0 && (
        <section className="favorites-card">
          <h2>{t.favorites}</h2>

          <div className="favorites-list">
            {favorites.map((favoriteCity) => {
              const favKey = typeof favoriteCity === 'string' ? favoriteCity : favoriteCity.id
              const favName = typeof favoriteCity === 'string' ? favoriteCity : favoriteCity.name

              return (
                <button
                  type="button"
                  key={favKey}
                  disabled={loading}
                  onClick={() => handleSelectFavorite(favoriteCity)}
                >
                  {favName}
                </button>
              )
            })}
          </div>
        </section>
      )}

      {error && <p className="error-message">{error}</p>}

      <section className={`weather-card ${weatherTheme}`}>
        <div className="weather-heading">
          <div>
            <h2>{searchedCity}</h2>
            <button
              type="button"
              className="favorite-button"
              onClick={toggleFavorite}
              disabled={!weather}
            >
              {isCurrentCityFavorite() ? t.savedFavorite : t.addFavorite}
            </button>
            <p>{weatherDescription}</p>
          </div>

          <div className="weather-icon">
            {weatherIcon}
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

      {weather && (
        <section className="clothing-card">
          <h2>{t.clothingTitle}</h2>
          <p>{clothingSuggestion}</p>
        </section>
      )}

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
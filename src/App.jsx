import { useEffect, useState } from 'react'
import './App.css'
import { translations } from './constants/translations'
import { weatherThemes } from './constants/weatherConfig'
import { fetchForecastByCoords, searchCityByName } from './services/weatherApi'
import TopControls from './components/TopControls'
import SearchBar from './components/SearchBar'
import FavoritesList from './components/FavoritesList'
import CurrentWeather from './components/CurrentWeather'
import ClothingAdvice from './components/ClothingAdvice'
import DailyForecast from './components/DailyForecast'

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
          nameVi: currentPlace.nameVi || currentPlace.name,
          nameEn: currentPlace.nameEn || currentPlace.name,
          latitude: currentPlace.latitude,
          longitude: currentPlace.longitude,
        },
      ]
    })
  }

  async function fetchWeatherByCoords(place) {
    const forecastData = await fetchForecastByCoords(place.latitude, place.longitude)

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
      const place = await searchCityByName(cityName)
      if (!place) {
        setError(t.cityNotFound)
        return
      }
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

    const favDisplayName =
      language === 'en' ? fav.nameEn || fav.name : fav.nameVi || fav.name
    setCity(favDisplayName)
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

  const weatherTheme = weatherThemes[weather?.weather_code] || 'cloudy'
  const displayedCityName = !currentPlace
    ? searchedCity
    : language === 'en'
      ? currentPlace.nameEn || currentPlace.name
      : currentPlace.nameVi || currentPlace.name

  return (
    <main className={`app weather-${weatherTheme}`}>
      <TopControls
        unit={unit}
        onUnitChange={setUnit}
        language={language}
        onLanguageChange={setLanguage}
      />

      <h1 className="app-title">Atmos</h1>
      <p className="app-description">{t.description}</p>

      <SearchBar
        city={city}
        onCityChange={setCity}
        onSearch={() => handleSearch()}
        loading={loading}
        t={t}
      />

      <FavoritesList
        favorites={favorites}
        loading={loading}
        onSelect={handleSelectFavorite}
        language={language}
        t={t}
      />

      {error && <p className="error-message">{error}</p>}

      <CurrentWeather
        cityName={displayedCityName}
        weather={weather}
        weatherTheme={weatherTheme}
        unit={unit}
        language={language}
        isFavorite={isCurrentCityFavorite()}
        onToggleFavorite={toggleFavorite}
        t={t}
      />

      <ClothingAdvice weather={weather} t={t} />

      <DailyForecast
        forecast={dailyForecast}
        unit={unit}
        language={language}
        t={t}
      />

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
const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search'
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast'

export async function searchCityByName(cityName) {
  const [viResponse, enResponse] = await Promise.all([
    fetch(`${GEOCODING_URL}?name=${encodeURIComponent(cityName)}&count=1&language=vi&format=json`),
    fetch(`${GEOCODING_URL}?name=${encodeURIComponent(cityName)}&count=1&language=en&format=json`),
  ])

  if (!viResponse.ok || !enResponse.ok) {
    throw new Error('Geocoding service failed')
  }

  const [viData, enData] = await Promise.all([viResponse.json(), enResponse.json()])
  const placeVi = viData.results?.[0]
  const placeEn = enData.results?.[0]

  const basePlace = placeVi || placeEn
  if (!basePlace) return null

  return {
    id: basePlace.id,
    name: basePlace.name,
    nameVi: placeVi?.name || basePlace.name,
    nameEn: placeEn?.name || basePlace.name,
    latitude: basePlace.latitude,
    longitude: basePlace.longitude,
  }
}

export async function fetchForecastByCoords(latitude, longitude) {
  const response = await fetch(
    `${FORECAST_URL}?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&hourly=temperature_2m,weather_code&timezone=auto`
  )

  if (!response.ok) {
    throw new Error('Forecast service failed')
  }

  return response.json()
}
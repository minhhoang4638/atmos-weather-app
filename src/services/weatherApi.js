export async function searchCityByName(cityName, language) {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&language=${language}&format=json`
  const response = await fetch(url)
  if (!response.ok) {
    throw new Error('Không lấy được thông tin thành phố.')
  }
  const data = await response.json()
  return data.results?.[0] || null
}

export async function fetchForecastByCoords(latitude, longitude) {
  const forecastUrl =
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}` +
    `&longitude=${longitude}` +
    `&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m` +
    `&daily=weather_code,temperature_2m_max,temperature_2m_min&forecast_days=5` +
    `&timezone=auto`

  const forecastResponse = await fetch(forecastUrl)
  if (!forecastResponse.ok) {
    throw new Error('Không lấy được dữ liệu thời tiết.')
  }
  return forecastResponse.json()
}
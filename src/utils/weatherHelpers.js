const WET_WEATHER_CODES = [51, 53, 55, 61, 63, 65, 80, 81, 82, 95, 96, 99]

export function formatTemperature(value, unit) {
  if (value == null) return `--°${unit}`
  const converted = unit === 'F' ? (value * 9) / 5 + 32 : value
  return `${Math.round(converted)}°${unit}`
}

export function getClothingSuggestion(weather, t) {
  if (!weather) return ''

  const weatherCode = weather.weather_code
  const feelsLikeC = weather.apparent_temperature ?? weather.temperature_2m

  if (WET_WEATHER_CODES.includes(weatherCode)) return t.clothingRain
  if (feelsLikeC >= 30) return t.clothingHot
  if (feelsLikeC >= 22) return t.clothingWarm
  if (feelsLikeC >= 15) return t.clothingCool
  return t.clothingCold
}
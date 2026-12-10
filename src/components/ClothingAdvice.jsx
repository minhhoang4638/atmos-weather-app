import { getClothingSuggestion } from '../utils/weatherHelpers'

export default function ClothingAdvice({ weather, t }) {
  if (!weather) return null

  return (
    <section className="clothing-card">
      <h2>{t.clothingTitle}</h2>
      <p>{getClothingSuggestion(weather, t)}</p>
    </section>
  )
}
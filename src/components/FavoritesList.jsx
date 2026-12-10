export default function FavoritesList({ favorites, loading, onSelect, language, t }) {
  if (favorites.length === 0) return null

  return (
    <section className="favorites-card">
      <h2>{t.favorites}</h2>

      <div className="favorites-list">
        {favorites.map((favoriteCity) => {
          const favKey = typeof favoriteCity === 'string' ? favoriteCity : favoriteCity.id
          const favName =
            typeof favoriteCity === 'string'
              ? favoriteCity
              : language === 'en'
                ? favoriteCity.nameEn || favoriteCity.name
                : favoriteCity.nameVi || favoriteCity.name

          return (
            <button
              type="button"
              key={favKey}
              disabled={loading}
              onClick={() => onSelect(favoriteCity)}
            >
              {favName}
            </button>
          )
        })}
      </div>
    </section>
  )
}
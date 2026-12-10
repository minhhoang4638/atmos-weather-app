export default function SearchBar({ city, onCityChange, onSearch, loading, t }) {
  return (
    <form
      className="search-form"
      onSubmit={(event) => {
        event.preventDefault()
        onSearch()
      }}
    >
      <input
        className="city-input"
        type="text"
        placeholder={t.inputPlaceholder}
        value={city}
        onChange={(event) => onCityChange(event.target.value)}
      />

      <button className="search-button" type="submit" disabled={loading}>
        {loading ? t.loading : t.search}
      </button>
    </form>
  )
}
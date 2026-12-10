export default function TopControls({ unit, onUnitChange, language, onLanguageChange }) {
  return (
    <div className="top-controls">
      <div className="unit-toggle">
        <button
          type="button"
          className={unit === 'C' ? 'active' : ''}
          aria-pressed={unit === 'C'}
          onClick={() => onUnitChange('C')}
        >
          °C
        </button>

        <button
          type="button"
          className={unit === 'F' ? 'active' : ''}
          aria-pressed={unit === 'F'}
          onClick={() => onUnitChange('F')}
        >
          °F
        </button>
      </div>

      <div className="language-toggle">
        <button
          type="button"
          className={language === 'vi' ? 'active' : ''}
          aria-pressed={language === 'vi'}
          onClick={() => onLanguageChange('vi')}
        >
          VI
        </button>

        <button
          type="button"
          className={language === 'en' ? 'active' : ''}
          aria-pressed={language === 'en'}
          onClick={() => onLanguageChange('en')}
        >
          EN
        </button>
      </div>
    </div>
  )
}
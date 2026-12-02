import './Settings.css';

const translations = {
  en: {
    title: 'Preferences',
    subtitle: 'Customize how OnTime looks and speaks to you',
    theme: 'Theme',
    themeDesc: 'Switch between light and dark mode',
    lightLabel: 'Light mode',
    darkLabel: 'Dark mode',
    language: 'Language',
    languageDesc: 'Choose interface language',
  },
  da: {
    title: 'Præferencer',
    subtitle: 'Tilpas hvordan OnTime ser ud og kommunikerer',
    theme: 'Tema',
    themeDesc: 'Skift mellem lyst og mørkt tema',
    lightLabel: 'Lyst tema',
    darkLabel: 'Mørkt tema',
    language: 'Sprog',
    languageDesc: 'Vælg sprog for brugerfladen',
  },
};

const SunIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
  </svg>
);

const MoonIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
  </svg>
);

const Settings = ({ theme, onToggleTheme, language, onChangeLanguage }) => {
  const t = translations[language] || translations.en;

  return (
    <div className="settings-page">
      <div className="settings-header">
        <h2>{t.title}</h2>
        <p className="settings-subtitle">{t.subtitle}</p>
      </div>

      <div className="settings-panel">
        {/* Række 1: Tema med rene ikoner */}
        <div className="setting-row">
          <div className="setting-info">
            <strong>{t.theme}</strong>
            <p className="setting-desc">{t.themeDesc}</p>
          </div>

          <div className="segmented-control" role="group" aria-label={t.theme}>
            <button
              type="button"
              className={`seg-btn icon-only ${theme === 'light' ? 'active' : ''}`}
              onClick={() => theme !== 'light' && onToggleTheme()}
              aria-label={t.lightLabel}
              title={t.lightLabel}
            >
              <SunIcon />
            </button>
            <button
              type="button"
              className={`seg-btn icon-only ${theme === 'dark' ? 'active' : ''}`}
              onClick={() => theme !== 'dark' && onToggleTheme()}
              aria-label={t.darkLabel}
              title={t.darkLabel}
            >
              <MoonIcon />
            </button>
          </div>
        </div>

        <div className="setting-divider" />

        {/* Række 2: Sprog */}
        <div className="setting-row">
          <div className="setting-info">
            <strong>{t.language}</strong>
            <p className="setting-desc">{t.languageDesc}</p>
          </div>

          <div className="segmented-control" role="group" aria-label={t.language}>
            <button
              type="button"
              className={`seg-btn ${language === 'da' ? 'active' : ''}`}
              onClick={() => onChangeLanguage('da')}
            >
              Dansk
            </button>
            <button
              type="button"
              className={`seg-btn ${language === 'en' ? 'active' : ''}`}
              onClick={() => onChangeLanguage('en')}
            >
              English
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
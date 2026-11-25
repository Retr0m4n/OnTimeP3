import { useState, useEffect } from 'react';
import './Settings.css';

const Settings = () => {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');
  const [language, setLanguage] = useState(() => localStorage.getItem('language') || 'da');
  const [timeFormat, setTimeFormat] = useState(() => localStorage.getItem('timeFormat') || '24h');
  const [savedMessage, setSavedMessage] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const handleSave = (e) => {
    e.preventDefault();
    localStorage.setItem('language', language);
    localStorage.setItem('timeFormat', timeFormat);
    setSavedMessage(true);
    setTimeout(() => setSavedMessage(false), 3000);
  };

  return (
    <div className="settings-page">
      <form onSubmit={handleSave} className="settings-form">
        <section className="settings-card">
          <h2>Udseende</h2>
          <div className="setting-row">
            <div>
              <strong>Tema</strong>
              <p className="setting-desc">Vælg mellem lyst og mørkt farvetema</p>
            </div>
            <button
              type="button"
              className="theme-toggle-btn"
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            >
              {theme === 'light' ? '🌙 Dark mode' : '☀️ Light mode'}
            </button>
          </div>
        </section>

        <section className="settings-card">
          <h2>Sprog og tid</h2>
          <label>
            Sprog
            <select value={language} onChange={(e) => setLanguage(e.target.value)}>
              <option value="da">Dansk</option>
              <option value="en">English</option>
            </select>
          </label>

          <label>
            Tidsformat
            <select value={timeFormat} onChange={(e) => setTimeFormat(e.target.value)}>
              <option value="24h">24-timers ur (14:30)</option>
              <option value="12h">12-timers ur (2:30 PM)</option>
            </select>
          </label>
        </section>

        <button type="submit" className="save-btn">
          Gem indstillinger
        </button>

        {savedMessage && <p className="saved-text">Indstillingerne er gemt!</p>}
      </form>
    </div>
  );
};

export default Settings;
import { useState, useEffect } from 'react';
import './Settings.css';


const Settings = () => {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });

useEffect(() => {
  document.documentElement.setAttribute('dark-theme', theme);
  localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  }

  return (
    <div className="settings-page">
      <h2>Appearance</h2>
      <button type="button" className="theme-toggle-btn" onClick={toggleTheme}>
        {theme === 'light' ? '🌙 Switch to Dark Mode' : '☀️ Switch to Light Mode'}
      </button>
    </div>
  )
};

export default Settings;

  

  
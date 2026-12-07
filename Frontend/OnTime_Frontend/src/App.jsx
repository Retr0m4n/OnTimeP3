import { useState, useEffect } from 'react';
import './App.css';
import Navbar from './components/NavBar.jsx';
import TopTitle from './components/TopTitle.jsx';
import DashBoard from './components/DashBoard.jsx';
import Settings from './components/SettingsPage/Settings.jsx';
import CalendarPage from './components/calendarComponents/CalendarPage.jsx';
import ClientTab from './components//clientTabComponents/clientTab.jsx'
import LoginPage from './components/LoginComponents/LoginPage.jsx';

function App() {
  const [activePage, setActivePage] = useState('LoginPage');

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const [language, setLanguage] = useState(() => {
    return localStorage.getItem('language') || 'en';
  });

  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  if (activePage === 'LoginPage') {
    return <LoginPage onLoginSuccess={() => setActivePage('Dashboard')} />;
  }

  return (
    <div className="App">
      <Navbar
        activePage={activePage}
        onSelectPage={setActivePage}
        language={language}
      />
      <main className="main-content">
          <TopTitle PageTitle={activePage} language={language} />
        {activePage === 'Dashboard' && <DashBoard language={language} />}
          {activePage === 'Calender' && <CalendarPage />}
          {activePage === 'Clients' && <ClientTab />}
        {activePage === 'Settings' && (
          <Settings
            theme={theme}
            onToggleTheme={toggleTheme}
            language={language}
            onChangeLanguage={setLanguage}
          />
        )}
      </main>
    </div>
  )
}

export default App;
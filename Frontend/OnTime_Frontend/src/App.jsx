import { useState, useEffect } from 'react'
import './App.css'
import Navbar from './components/NavBar.jsx'
import TopTitle from './components/TopTitle.jsx'
import Settings from './components/SettingsPage/Settings.jsx'

function App() {
  // Læser adressefeltet, når siden åbnes eller genindlæses
  const getPageFromUrl = () => {
    return window.location.pathname.toLowerCase() === '/settings'
      ? 'Settings'
      : 'Dashboard'
  }

  const [activePage, setActivePage] = useState(getPageFromUrl)

  // Skifter side og opdaterer URL'en i browseren uden at genindlæse siden
  const handleSelectPage = (page) => {
    setActivePage(page)
    const newPath = page === 'Settings' ? '/settings' : '/'
    window.history.pushState({}, '', newPath)
  }

  // Gør at browserens tilbage- og frem-knapper virker
  useEffect(() => {
    const handlePopState = () => setActivePage(getPageFromUrl())
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  return (
    <div className="App">
      <TopTitle PageTitle={activePage} />
      <Navbar onSelectPage={handleSelectPage} />

      {activePage === 'Settings' && <Settings />}
    </div>
  )
}

export default App
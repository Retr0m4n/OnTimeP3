import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Navbar from './components/NavBar.jsx'
import TopTitle from './components/TopTitle.jsx'
import Settings from "./components/SettingsPage/Settings.jsx";

function App() {
  const [activePage, setActivePage] = useState("Dashboard")

  return (
    <div className="App">
      <TopTitle PageTitle={activePage} />
      <Navbar onSelectPage={setActivePage} />

      {activePage === "Settings" && <Settings />}
    </div>
  )
}

export default App

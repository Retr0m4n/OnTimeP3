import { useState } from 'react'
import './App.css'
import CalendarPage from './components/calendarComponents/CalendarPage.jsx'
import Navbar from './components/NavBar.jsx'
import TopTitle from './components/TopTitle.jsx'
import Settings from "./components/SettingsPage/Settings.jsx";

function App() {
  const [activePage, setActivePage] = useState("Dashboard")

  return (
    <div className="App">
        <TopTitle
            PageTitle={"Dashboard"}
        />
        <Navbar />
    </div>
  )
}

export default App

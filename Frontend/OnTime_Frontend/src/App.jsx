import { useState } from 'react'
import './App.css'
import CalendarPage from './components/calendarComponents/CalendarPage.jsx'
import Navbar from './components/NavBar.jsx'
import TopTitle from './components/TopTitle.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="App">

        <TopTitle
            PageTitle={"Dashboard"}
        />
        <Navbar />
        <div className="PageContent">
            <CalendarPage />
        </div>
    </div>
  )
}

export default App

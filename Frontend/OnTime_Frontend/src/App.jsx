import { useState } from 'react'
import './App.css'
import CalendarPage from './components/calendarComponents/CalendarPage.jsx'
import Navbar from './components/NavBar.jsx'
import TopTitle from './components/TopTitle.jsx'
import ClientTab from './components//clientTabComponents/clientTab.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="App">
        <div className="leftSection">
            <Navbar />
        </div>
        <div className="rightSection">
            <TopTitle
                PageTitle={"Clients"}
            />
            <ClientTab />
        </div>
    </div>
  )
}

export default App

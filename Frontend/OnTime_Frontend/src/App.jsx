import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Navbar from './components/NavBar.jsx'
import TopTitle from './components/TopTitle.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="App">
        <div className="leftSection">
            <Navbar />
        </div>
        <div className="rightSection">
            <TopTitle
                PageTitle={"Dashboard"}
            />
        </div>
    </div>
  )
}

export default App

import './App.css';
import Navbar from './components/NavBar.jsx';
import TopTitle from './components/TopTitle.jsx';
import DashBoard from './components/DashBoard.jsx';

function App() {
  return (
    <div className="App">
      <div className="leftSection">
        <Navbar />
      </div>
      <div className="rightSection">
        <TopTitle PageTitle={'Dashboard'} />
        <DashBoard />
      </div>
    </div>
  );
}

export default App;

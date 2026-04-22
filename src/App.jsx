import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import GalaxyBackground from './components/GalaxyBackground';
import Home from './pages/Home';
import About from './pages/About';
import Events from './pages/Events';
import Admin from './pages/Admin';

function App() {
  return (
    <>
      <GalaxyBackground />
      <Navbar />
      <div style={{ paddingTop: '80px', minHeight: '100vh', display: 'flex', flexDirection: 'column', position: 'relative', zIndex: 1 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/events" element={<Events />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </div>
    </>
  )
}

export default App;

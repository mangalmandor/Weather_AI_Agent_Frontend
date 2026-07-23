import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import LiveWeather from "./pages/LiveWeather";
import WeatherAgentPage from './pages/WeatherAgentPage';
import RadarMaps from './pages/RadarMaps';

const App = () => {
  return (
    <Router>
      <div className="min-h-screen bg-slate-950 text-slate-200">
        {/* Navbar stays persistent across all routes */}
        <Navbar />

        {/* Dynamic route rendering */}
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/weather" element={<LiveWeather />} />
          <Route path="/agent" element={<WeatherAgentPage />} />
          <Route path="/maps" element={<RadarMaps />} />
          {/* Fallback route back to home if user hits a route that doesn't exist */}
          <Route path="*" element={<HomePage />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
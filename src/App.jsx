import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Dashboard from './pages/Dashboard.jsx';
import UavAnalysis from './pages/UavAnalysis.jsx';
import MapPage from './pages/MapPage.jsx';
import DamageAssessment from './pages/DamageAssessment.jsx';
import Agents from './pages/Agents.jsx';
import ResponsePlan from './pages/ResponsePlan.jsx';
import Georeferencing from './pages/Georeferencing.jsx';
import About from './pages/About.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="uav" element={<UavAnalysis />} />
        <Route path="map" element={<MapPage />} />
        <Route path="damage" element={<DamageAssessment />} />
        <Route path="agents" element={<Agents />} />
        <Route path="response" element={<ResponsePlan />} />
        <Route path="georef" element={<Georeferencing />} />
        <Route path="about" element={<About />} />
      </Route>
    </Routes>
  );
}

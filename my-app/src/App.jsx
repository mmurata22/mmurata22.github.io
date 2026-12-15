import { Routes, Route } from 'react-router-dom';
import Navbar from './components/NavBar';
import Home from './pages/Home';

// Import Pages
import About from './pages/About';
import Work from './pages/Work';
import Contact from './pages/Contact';

// Import pages for Work
import Fukushima from './pages/Fukushima';
import NHI from './pages/NHI';
import NHIProject1 from './pages/NHIProject1';
import RIVR from './pages/RIVR';
import SSI from './pages/SSI';
import UniSource from './pages/uniSource';
import Ourion from './pages/Ourion';
import BAMBUXR from './pages/BAMBUXR';
import Sera from './pages/Sera';
import SportsIcons from './pages/SportsIcons';
import WayfindingKiosk from './pages/WayfindingKiosk';
import PatientPortal from './pages/PatientPortal';
import ProjectFantasy from './pages/ProjectFantasy';
import GalleryView from './pages/GalleryView';
import NotFound from "./pages/NotFound";

import './App.css';

function App() {
  return (
    <>
      <Navbar />
      
      <Routes>
        <Route path="/" element={<Home />} />
        
        <Route path="/about" element={<About />} />
        <Route path="/work" element={<Work />} />
        <Route path="/contact" element={<Contact />} />

        <Route path="/work/fukushima" element={<Fukushima />} />
        <Route path="/work/rivr" element={<RIVR />} />
        <Route path="/work/ssi" element={<SSI />} />
        <Route path="/work/sera" element={<Sera />} />

        <Route path="/work/nhi" element={<NHI />} />
        <Route path="/work/nhi-project-1" element={<NHIProject1 />} />

        <Route path="/work/unisource" element={<UniSource />} />
        <Route path="/work/ourion" element={<Ourion />} />
        <Route path="/work/bambuxr" element={<BAMBUXR />} />

        <Route path="/work/wayfinding-kiosk" element={<WayfindingKiosk />} />
        <Route path="/work/patient-portal" element={<PatientPortal />} />
        <Route path="/work/project-fantasy" element={<ProjectFantasy />} />

        <Route path="/work/sports-icons" element={<SportsIcons />} />
        <Route path="/work/gallery/:id" element={<GalleryView />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
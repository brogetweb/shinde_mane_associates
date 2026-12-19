import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import About from "../pages/About";
import PracticeAreas from "../pages/PracticeAreas";
import Expertise from "../pages/Expertise";
import Team from "../pages/Team";
import Insights from "../pages/Insights";
import Career from "../pages/Career";
import Contact from "../pages/Contact";
import Achievements from "../pages/Achievements";
export default function AppRoutes() {
  return (
    
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/practice-areas" element={<PracticeAreas />} />
      <Route path="/our-expertise" element={<Expertise />} />
      <Route path="/team" element={<Team />} />
      <Route path="/insights" element={<Insights />} />
      <Route path="/careers" element={<Career />} />
      <Route path="/contact" element={<Contact />} />
<Route path="/achievements" element={<Achievements />} />

      <Route
        path="*"
        element={
          <div className="not-found">
            <h1>404</h1>
            <p>Page not found.</p>
          </div>
        }
      />
    </Routes>
  );
}
import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServicesAndAbout from './components/ServicesAndAbout';
import PortfolioAndFooter from './components/PortfolioAndFooter';
import Contact from './pages/Contact';
import { PrivacyPolicy, Terms, Refund } from './pages/Legal';


import SmoothScroll from './components/SmoothScroll';
import CinematicCanvas from './components/canvas/CinematicCanvas';

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const HomePage = () => (
  <main>
    <Hero />
    <ServicesAndAbout />
    <PortfolioAndFooter />
  </main>
);

const App = () => {
  return (
    <Router>
      <SmoothScroll>
        <ScrollToTop />


        {/* The 3D Cinematic Layer (Replacing LiquidBackground) */}
        <CinematicCanvas />

        <div className="min-h-screen text-slate-200 selection:bg-cyan-500/30 relative z-10 bg-transparent">
          <Navbar />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/refund" element={<Refund />} />
          </Routes>
        </div>
      </SmoothScroll>
    </Router>
  );
};

export default App;

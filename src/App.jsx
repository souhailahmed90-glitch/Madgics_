import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ScrollToTop from './components/ScrollToTop';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Technologies from './components/Technologies';
import LogoCarousel from './components/LogoCarousel';
import Contact from './components/Contact';
import Portfolio from './pages/Portfolio';

function Home() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <About />
      <Technologies />
      <Services />
      <LogoCarousel />
      <Contact />
      <footer style={{
        padding: '2rem 0',
        textAlign: 'center',
        color: 'var(--text-secondary)',
        background: 'var(--bg-primary)',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        fontSize: '0.9rem'
      }}>
        <p>&copy; {new Date().getFullYear()} MADGICS Agency. All rights reserved.</p>
      </footer>
    </div>
  );
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/portfolio" element={<Portfolio />} />
      </Routes>
    </Router>
  );
}

export default App;

import React, { useEffect, useState } from 'react';
import './App.css';
import heroBg from './assets/hero-bg.png';
import Quest from './components/Quest';
import Navbar from './components/Navbar';
import SolverHub from './components/Solver';
import Arena from './components/Arena';
import AIShowdown from './components/Showdown';
import Leaderboard from './components/Leader';
import {
  BrowserRouter,
  Routes,
  Route,
  Link
} from 'react-router-dom';


function App() {
  const [scrolled, setScrolled] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');


  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="app-container">
      <Navbar scrolled={scrolled} setCurrentPage={setCurrentPage} />

      {currentPage === 'home' && (
        <section className="hero">
          <div className="hero-background-wrapper">
            <img src={heroBg} alt="Robotic Dragon Landscape" className="hero-background" />
            <div className="hero-overlay"></div>
          </div>

        <div className="embers-container">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="ember"></div>
          ))}
        </div>

        <div className="hero-content">
          <h1 className="hero-title">LEARNLOOP</h1>
          <p className="hero-tagline">Learn. Teach. Grow Together.</p>
          
          <div className="cta-group">
            <button className="cta-primary" onClick={(e) => { e.preventDefault(); setCurrentPage('quest'); }}> 
              Start Quest
            </button>
            <button className="cta-secondary">
              Become a Mentor
            </button>
          </div>
        </div>
      </section>
      ) }

      {currentPage === 'quest' && <Quest />}
      {currentPage === 'solver' && <SolverHub />}
      {currentPage === 'ai' && <AIShowdown />}
      {currentPage === 'arena' && <Arena />}
      {currentPage === 'leaderboard' && <Leaderboard />}
    </div>
  );
}

export default App;

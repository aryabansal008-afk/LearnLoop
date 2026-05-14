import React from 'react';
import Quest from './Quest';
import SolverHub from './Solver';


function Navbar({ scrolled, setCurrentPage }) {
  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-left">
        <span className="logo">LearnLoop</span>
      </div>

      <div className="nav-center">
        <a href="#home" className="nav-link active"
          onClick={(e) => { e.preventDefault(); setCurrentPage('home'); }}>Home</a>
        <a href="#quest" className="nav-link"
          onClick={(e) => { e.preventDefault(); setCurrentPage('quest'); }}>Quest Hub</a>
        <a href="#solver" className="nav-link"
          onClick={(e) => { e.preventDefault(); setCurrentPage('solver'); }}>Solver Hub</a>
        <a href="#ai" className="nav-link"
          onClick={(e) => { e.preventDefault(); setCurrentPage('ai'); }}>AI Showdown</a>
        <a href="#leaderboard" className="nav-link"
        onClick={(e) => { e.preventDefault(); setCurrentPage('leaderboard'); }}>Leaderboard</a>
        <a href="#arena" className="nav-link"
        onClick={(e) => { e.preventDefault(); setCurrentPage('arena'); }}>Arena</a>
      </div>

      <div className="nav-right">
        <button className="login-btn">Login</button>
        <div className="streak-indicator">
          <span className="fire-icon">🔥</span>
          <span className="streak-count">0</span>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
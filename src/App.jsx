import React, { useState } from 'react';
import HomeView from './HomeView';
import GamesHub from './GamesHub';
import './index.css';

function App() {
  const [activeTab, setActiveTab] = useState('home');

  return (
    <div>
      <nav className="navbar">
        <div className="nav-tabs">
          <button 
            className={`nav-btn ${activeTab === 'home' ? 'active' : ''}`}
            onClick={() => setActiveTab('home')}
          >
            Home
          </button>
          <button 
            className={`nav-btn ${activeTab === 'games' ? 'active' : ''}`}
            onClick={() => setActiveTab('games')}
          >
            Games & Puzzles
          </button>
        </div>
      </nav>

      {activeTab === 'home' ? <HomeView /> : <GamesHub />}
    </div>
  );
}

export default App;

import React, { useState } from 'react';
import { Grid2x2, LayoutGrid, ArrowLeft } from 'lucide-react';
import StrandsGame from './StrandsGame';
import ConnectionsGame from './ConnectionsGame';

export default function GamesHub() {
  const [selectedGame, setSelectedGame] = useState(null);

  if (selectedGame === 'strands') {
    return <StrandsGame onBack={() => setSelectedGame(null)} />;
  }

  if (selectedGame === 'connections') {
    return <ConnectionsGame onBack={() => setSelectedGame(null)} />;
  }

  return (
    <div className="games-hub-container">
      <h2 className="games-hub-title">Campaign Games & Puzzles</h2>
      
      <div className="games-hub-cards">
        {/* Strands Card */}
        <div className="game-card">
          <div className="game-card-top" style={{ backgroundColor: '#d1e0d7' }}>
            <Grid2x2 size={48} color="#2b2b2b" strokeWidth={1.5} />
            <h3>Strands</h3>
          </div>
          <div className="game-card-bottom">
            <button className="play-button" onClick={() => setSelectedGame('strands')}>
              Play
            </button>
          </div>
        </div>

        {/* Connections Card */}
        <div className="game-card">
          <div className="game-card-top" style={{ backgroundColor: '#d8def0' }}>
            <LayoutGrid size={48} color="#2b2b2b" strokeWidth={1.5} />
            <h3>Connections</h3>
          </div>
          <div className="game-card-bottom">
            <button className="play-button" onClick={() => setSelectedGame('connections')}>
              Play
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

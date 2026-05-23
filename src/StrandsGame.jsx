import React, { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';

const GRID_LETTERS = [
  'V', 'A', 'S', 'L', 'E', 'A', 
  'D', 'I', 'A', 'H', 'E', 'D', 
  'A', 'O', 'T', 'S', 'V', 'R', 
  'G', 'W', 'I', 'G', 'T', 'I', 
  'S', 'Y', 'T', 'T', 'N', 'R', 
  'M', 'A', 'V', 'K', 'I', 'O', 
  'R', 'O', 'E', 'N', 'B', 'O', 
  'T', 'I', 'C', 'D', 'L', 'D'
];

const COLS = 6;
const ROWS = 8;

const THEME_WORDS = ["LEADER", "KIND", "WITTY", "DAGOAT", "STRONG", "SMART", "BOLD", "VOICE"];
const GOLDEN_WORD = "VAISHVI";
const ALL_WORDS = [...THEME_WORDS, GOLDEN_WORD];

const WORD_PATHS = {
  'VAISHVI': [0, 1, 7, 2, 9, 16, 23],
  'LEADER': [3, 4, 5, 11, 10, 17],
  'DAGOAT': [6, 12, 18, 13, 8, 14],
  'STRONG': [15, 22, 29, 35, 28, 21],
  'WITTY': [19, 20, 27, 26, 25],
  'SMART': [24, 30, 31, 36, 42],
  'VOICE': [32, 37, 43, 44, 38],
  'KIND': [33, 34, 39, 45],
  'BOLD': [40, 41, 46, 47]
};

export default function StrandsGame({ onBack }) {
  const [selectedPath, setSelectedPath] = useState([]);
  const [foundPaths, setFoundPaths] = useState([]);
  const [foundWords, setFoundWords] = useState([]);
  const [isDragging, setIsDragging] = useState(false);
  const [hintedTiles, setHintedTiles] = useState([]);
  
  const [hintProgress, setHintProgress] = useState(0); // 0, 1, 2
  const [hintsAvailable, setHintsAvailable] = useState(0);
  const [foundNonTheme, setFoundNonTheme] = useState(new Set());
  
  const [showWin, setShowWin] = useState(false);
  const [centers, setCenters] = useState([]);
  const gridRef = useRef(null);

  const updateCenters = () => {
    if (gridRef.current) {
      const tiles = Array.from(gridRef.current.children).filter(c => c.classList.contains('tile'));
      const newCenters = tiles.map(tile => ({
        x: tile.offsetLeft + tile.offsetWidth / 2,
        y: tile.offsetTop + tile.offsetHeight / 2,
      }));
      setCenters(newCenters);
    }
  };

  useEffect(() => {
    // Initial center calc (timeout to let layout settle)
    setTimeout(updateCenters, 50);
    window.addEventListener('resize', updateCenters);
    return () => window.removeEventListener('resize', updateCenters);
  }, []);

  useEffect(() => {
    if (foundWords.length === ALL_WORDS.length) {
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 }
      });
      setTimeout(() => setShowWin(true), 1500);
    }
  }, [foundWords]);

  const isAdjacent = (idx1, idx2) => {
    const r1 = Math.floor(idx1 / COLS);
    const c1 = idx1 % COLS;
    const r2 = Math.floor(idx2 / COLS);
    const c2 = idx2 % COLS;
    return Math.abs(r1 - r2) <= 1 && Math.abs(c1 - c2) <= 1;
  };

  const handlePointerDown = (e) => {
    const el = document.elementFromPoint(e.clientX, e.clientY);
    if (!el || !el.dataset.index) return;
    
    const idx = parseInt(el.dataset.index, 10);
    if (foundPaths.flat().includes(idx)) return;
    
    setIsDragging(true);
    setSelectedPath([idx]);
    document.body.style.userSelect = 'none';
  };

  const handlePointerMove = (e) => {
    if (!isDragging) return;
    
    const el = document.elementFromPoint(e.clientX, e.clientY);
    if (!el || !el.dataset.index) return;
    
    const idx = parseInt(el.dataset.index, 10);
    if (foundPaths.flat().includes(idx)) return;
    
    const lastIdx = selectedPath[selectedPath.length - 1];
    
    if (idx !== lastIdx) {
      if (selectedPath.includes(idx)) {
        if (selectedPath[selectedPath.length - 2] === idx) {
          setSelectedPath(prev => prev.slice(0, -1));
        }
      } else if (isAdjacent(lastIdx, idx)) {
        setSelectedPath(prev => [...prev, idx]);
      }
    }
  };

  const checkDictionary = async (word) => {
    if (word.length < 4) return;
    if (foundNonTheme.has(word)) return;
    
    try {
      const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
      if (res.ok) {
        setFoundNonTheme(prev => new Set(prev).add(word));
        if (hintProgress === 2) {
          setHintProgress(0);
          setHintsAvailable(prev => prev + 1);
        } else {
          setHintProgress(prev => prev + 1);
        }
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handlePointerUp = () => {
    if (!isDragging) return;
    setIsDragging(false);
    document.body.style.userSelect = '';
    
    if (selectedPath.length > 0) {
      const word = selectedPath.map(idx => GRID_LETTERS[idx]).join('');
      
      if (ALL_WORDS.includes(word) && !foundWords.includes(word)) {
        setFoundWords(prev => [...prev, word]);
        setFoundPaths(prev => [...prev, selectedPath]);
        
        if (hintedTiles.length > 0) {
          const hintedWordFound = selectedPath.some(idx => hintedTiles.includes(idx));
          if (hintedWordFound) {
            setHintedTiles([]);
          }
        }
      } else if (word.length >= 4) {
        checkDictionary(word.toLowerCase());
      }
    }
    
    setSelectedPath([]);
  };

  const handleHintClick = () => {
    if (hintsAvailable > 0 && hintedTiles.length === 0) {
      const unfound = ALL_WORDS.filter(w => !foundWords.includes(w));
      if (unfound.length > 0) {
        const targetWord = unfound[Math.floor(Math.random() * unfound.length)];
        setHintedTiles(WORD_PATHS[targetWord]);
        setHintsAvailable(prev => prev - 1);
      }
    }
  };

  const currentWord = selectedPath.map(idx => GRID_LETTERS[idx]).join('');

  return (
    <div className="strands-layout">
      {/* Left Column Dashboard */}
      <div className="strands-dashboard">
        {onBack && (
          <button className="back-btn" onClick={onBack}>
            ← Back to Games
          </button>
        )}
        <div className="theme-box">
          <div className="theme-top">TODAY'S THEME</div>
          <div className="theme-bottom">Vaishvi</div>
        </div>

        <div className="progress-text">
          {foundWords.length} of {ALL_WORDS.length} theme words found.
        </div>

        <div className="hint-system">
          <div className="hint-meter-container">
            {[0, 1, 2].map(i => (
              <div key={i} className={`hint-dot ${hintProgress > i ? 'filled' : ''}`} />
            ))}
          </div>
          <button 
            className="hint-btn" 
            onClick={handleHintClick}
            disabled={hintsAvailable === 0 || hintedTiles.length > 0 || foundWords.length === ALL_WORDS.length}
          >
            Hint {hintsAvailable > 0 ? `(${hintsAvailable})` : ''}
          </button>
          <div style={{ fontSize: '0.85rem', color: '#666', marginTop: '10px' }}>
            Find 3 valid words (4+ letters) to get a hint!
          </div>
        </div>

        {selectedPath.length > 0 && (
          <div className="current-word">
            {currentWord}
          </div>
        )}
      </div>

      {/* Right Column Grid */}
      <div className="strands-game-board">
        <div 
          className="grid"
          ref={gridRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
        >
          {/* SVG Overlay for drawing lines */}
          <svg className="svg-lines">
            {foundPaths.map((path, i) => {
              if (!centers.length) return null;
              const points = path.map(idx => `${centers[idx]?.x || 0},${centers[idx]?.y || 0}`).join(' ');
              const isGolden = path === foundPaths[foundWords.indexOf(GOLDEN_WORD)];
              return (
                <polyline 
                  key={i} 
                  points={points} 
                  fill="none" 
                  stroke={isGolden ? '#fde047' : '#93c5fd'} 
                  strokeWidth="10" 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                />
              );
            })}
            
            {selectedPath.length > 1 && centers.length > 0 && (
              <polyline 
                points={selectedPath.map(idx => `${centers[idx]?.x || 0},${centers[idx]?.y || 0}`).join(' ')} 
                fill="none" 
                stroke="#d1d5db" 
                strokeWidth="10" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
              />
            )}
          </svg>

          {/* Grid Tiles */}
          {GRID_LETTERS.map((letter, idx) => {
            const isSelected = selectedPath.includes(idx);
            const isFound = foundPaths.flat().includes(idx);
            
            let isGolden = false;
            if (isFound) {
              const goldenPath = foundPaths[foundWords.indexOf(GOLDEN_WORD)];
              if (goldenPath && goldenPath.includes(idx)) {
                isGolden = true;
              }
            }

            const isHinted = hintedTiles.includes(idx);

            return (
              <div 
                key={idx}
                data-index={idx}
                className={`tile ${isSelected ? 'selected' : ''} ${isFound && !isGolden ? 'found' : ''} ${isGolden ? 'golden' : ''} ${isHinted && !isFound ? 'hinted' : ''}`}
              >
                {letter}
              </div>
            );
          })}
        </div>
      </div>

      {showWin && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>You Won!</h2>
            <p>You found all the campaign words and the golden word!</p>
            <h3 style={{ fontSize: '2rem', marginBottom: '20px' }}>Vote for Vaishvi!</h3>
            <button onClick={() => setShowWin(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

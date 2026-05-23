import React, { useState, useEffect } from 'react';

const GROUPS = [
  {
    id: 1,
    color: '#f9df6d',
    title: 'WHAT YOU SHOULD DO',
    items: ['VOTE', 'FOR', 'VAISHVI', 'ON MAY 29TH']
  },
  {
    id: 2,
    color: '#a0c35a',
    title: 'THINGS VAISHVI IS GOOD AT',
    items: ['LEADING', 'THE DOUGIE', 'LISTENING', 'FINISHING IAS IN ONE NIGHT']
  },
  {
    id: 3,
    color: '#b0c4ef',
    title: 'THINGS VAISHVI WANTS TO CHANGE',
    items: ['SCHOOL SPIRIT', 'MORE SENIOR EVENTS', 'COMMUNICATION GAPS', 'INCLUSIVITY']
  },
  {
    id: 4,
    color: '#ba81c5',
    title: "VAISHVI'S MANIFESTO",
    items: ['STRENGTH IN UNITY', 'IMPORTANCE OF DIVERSITY', 'SECOND CHANCES', 'PERSISTENCE THROUGH RESILIENCE']
  }
];

const INITIAL_ITEMS = GROUPS.flatMap(g => g.items);

function shuffleArray(array) {
  const newArr = [...array];
  for (let i = newArr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
  }
  return newArr;
}

export default function ConnectionsGame({ onBack }) {
  const [items, setItems] = useState([]);
  const [selected, setSelected] = useState([]);
  const [solvedGroups, setSolvedGroups] = useState([]);
  const [mistakes, setMistakes] = useState(4);
  const [shakeTiles, setShakeTiles] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  const [showWin, setShowWin] = useState(false);
  const [showLoss, setShowLoss] = useState(false);
  const [hintsRemaining, setHintsRemaining] = useState(3);

  useEffect(() => {
    setItems(shuffleArray(INITIAL_ITEMS));
  }, []);

  const handleTileClick = (item) => {
    if (selected.includes(item)) {
      setSelected(selected.filter(i => i !== item));
    } else {
      if (selected.length < 4) {
        setSelected([...selected, item]);
      }
    }
  };

  const handleShuffle = () => {
    setItems(shuffleArray(items));
  };

  const handleDeselectAll = () => {
    setSelected([]);
  };

  const handleHint = () => {
    if (hintsRemaining === 0 || items.length === 0) return;
    
    const unsolvedGroups = GROUPS.filter(g => !solvedGroups.some(sg => sg.id === g.id));
    if (unsolvedGroups.length > 0) {
      const targetGroup = unsolvedGroups[Math.floor(Math.random() * unsolvedGroups.length)];
      const twoItems = targetGroup.items.slice(0, 2); // get two items
      setSelected(twoItems);
      setHintsRemaining(prev => prev - 1);
    }
  };

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  const handleSubmit = () => {
    if (selected.length !== 4) return;

    // Check if selected matches any group perfectly
    let matchedGroup = null;
    let maxOverlap = 0;

    for (const group of GROUPS) {
      if (solvedGroups.some(sg => sg.id === group.id)) continue;
      
      const overlap = selected.filter(item => group.items.includes(item)).length;
      if (overlap === 4) {
        matchedGroup = group;
        break;
      }
      if (overlap > maxOverlap) {
        maxOverlap = overlap;
      }
    }

    if (matchedGroup) {
      // Correct!
      setSolvedGroups([...solvedGroups, matchedGroup]);
      setItems(items.filter(item => !selected.includes(item)));
      setSelected([]);
      
      if (solvedGroups.length + 1 === 4) {
        setTimeout(() => setShowWin(true), 800);
      }
    } else {
      // Incorrect
      if (maxOverlap === 3) {
        showToast("One away!");
      }
      
      setShakeTiles(true);
      setTimeout(() => setShakeTiles(false), 500);
      
      const newMistakes = mistakes - 1;
      setMistakes(newMistakes);
      
      if (newMistakes === 0) {
        setTimeout(() => {
          // Auto solve the rest
          setSolvedGroups(GROUPS);
          setItems([]);
          setSelected([]);
          setShowLoss(true);
        }, 1000);
      }
    }
  };

  return (
    <div className="connections-layout">
      {onBack && (
        <button className="back-btn" onClick={onBack}>
          ← Back to Games
        </button>
      )}
      
      <div className="connections-header">
        <h2>Create four groups of four!</h2>
      </div>

      <div className="connections-board-container">
        {toastMessage && (
          <div className="connections-toast">{toastMessage}</div>
        )}

        <div className="connections-board">
          {/* Solved Groups */}
          {solvedGroups.map(group => (
            <div 
              key={group.id} 
              className="solved-row"
              style={{ backgroundColor: group.color }}
            >
              <div className="solved-title">{group.title}</div>
              <div className="solved-items">{group.items.join(', ')}</div>
            </div>
          ))}

          {/* Active Grid */}
          {items.length > 0 && (
            <div className="connections-grid">
              {items.map(item => (
                <button
                  key={item}
                  className={`connections-tile ${selected.includes(item) ? 'selected' : ''} ${shakeTiles && selected.includes(item) ? 'shake' : ''}`}
                  onClick={() => handleTileClick(item)}
                >
                  <span className="tile-text">{item}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="connections-footer">
        <div className="mistakes-tracker">
          Mistakes Remaining: 
          <div className="mistakes-dots">
            {[...Array(4)].map((_, i) => (
              <div key={i} className={`mistake-dot ${i >= mistakes ? 'lost' : ''}`} />
            ))}
          </div>
        </div>
        
        <div className="connections-controls">
          <button className="control-btn" onClick={handleHint} disabled={hintsRemaining === 0 || items.length === 0}>
            Hint {hintsRemaining > 0 ? `(${hintsRemaining})` : ''}
          </button>
          <button className="control-btn" onClick={handleShuffle} disabled={items.length === 0}>
            Shuffle
          </button>
          <button className="control-btn" onClick={handleDeselectAll} disabled={selected.length === 0}>
            Deselect All
          </button>
          <button 
            className="control-btn submit-btn" 
            onClick={handleSubmit} 
            disabled={selected.length !== 4}
          >
            Submit
          </button>
        </div>
      </div>

      {showWin && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>You made the right connections!</h2>
            <h3 style={{ fontSize: '2rem', marginBottom: '20px' }}>Vote Vaishvi on May 29th!</h3>
            <button onClick={() => setShowWin(false)}>Close</button>
          </div>
        </div>
      )}

      {showLoss && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Better luck next time!</h2>
            <p>But you can still make the right choice:</p>
            <h3 style={{ fontSize: '2rem', marginBottom: '20px' }}>Vote Vaishvi!</h3>
            <button onClick={() => setShowLoss(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

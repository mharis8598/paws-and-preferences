import { useState, useCallback } from 'react';
import { generateCats, TOTAL_CATS } from './utils/catGenerator';
import IntroScreen from './components/IntroScreen';
import SummaryScreen from './components/SummaryScreen';
import SwipeCard from './components/SwipeCard';
import ActionButtons from './components/ActionButtons';
import ProgressBar from './components/ProgressBar';

/**
 * Root application component.
 *
 * Manages three phases:
 *  1. intro    – Splash screen with instructions
 *  2. swiping  – Card stack with swipe gestures
 *  3. summary  – Results showing liked cats
 */
export default function App() {
  const [phase, setPhase] = useState('intro');
  const [cats, setCats] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [liked, setLiked] = useState([]);
  const [disliked, setDisliked] = useState([]);

  // ── Start / restart a session ──
  const startGame = useCallback(() => {
    setCats(generateCats(TOTAL_CATS));
    setCurrentIndex(0);
    setLiked([]);
    setDisliked([]);
    setPhase('swiping');
  }, []);

  // ── Handle a completed swipe ──
  const handleSwipe = useCallback(
    (action) => {
      const cat = cats[currentIndex];

      if (action === 'like') {
        setLiked((prev) => [...prev, cat]);
      } else {
        setDisliked((prev) => [...prev, cat]);
      }

      const next = currentIndex + 1;
      if (next >= cats.length) {
        setTimeout(() => setPhase('summary'), 300);
      }
      setCurrentIndex(next);
    },
    [cats, currentIndex]
  );

  // ── Phase: Intro ──
  if (phase === 'intro') {
    return (
      <div className="app">
        <IntroScreen onStart={startGame} />
      </div>
    );
  }

  // ── Phase: Summary ──
  if (phase === 'summary') {
    return (
      <div className="app">
        <SummaryScreen
          liked={liked}
          disliked={disliked}
          total={cats.length}
          onRestart={startGame}
        />
      </div>
    );
  }

  // ── Phase: Swiping ──
  const visibleCards = cats.slice(currentIndex, currentIndex + 3);

  return (
    <div className="app">
      <div className="header">
        <h1>
          Paws &amp; <span>Preferences</span>
        </h1>
        <div className="subtitle">Find your favourite kitty</div>
      </div>

      <ProgressBar current={currentIndex} total={cats.length} />

      <div className="card-area">
        <div className="card-stack">
          {/* Render in reverse so the top card is last in DOM (on top) */}
          {visibleCards
            .map((cat, i) => (
              <SwipeCard
                key={cat.id}
                cat={cat}
                isTop={i === 0}
                position={i}
                onSwipe={handleSwipe}
              />
            ))
            .reverse()}
        </div>
      </div>

      <ActionButtons />
    </div>
  );
}

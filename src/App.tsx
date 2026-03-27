import React from 'react';
import { useGameStore } from './store/gameStore';
import { Home } from './pages/Home';
import { Game } from './pages/Game';
import { Result } from './pages/Result';

export default function App() {
  const currentPage = useGameStore((s) => s.currentPage);

  return (
    <div className="min-h-screen bg-gray-900">
      {currentPage === 'home' && <Home />}
      {currentPage === 'game' && <Game />}
      {currentPage === 'result' && <Result />}
    </div>
  );
}

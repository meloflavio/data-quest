import React from 'react';
import { useGameStore } from '../store/gameStore';
import { GameBoard } from '../components/GameBoard';
import { SortGameBoard } from '../components/SortGameBoard';

export function Game() {
  const currentLevel = useGameStore((s) => s.currentLevel);

  if (!currentLevel) return null;

  if (currentLevel.mode === 'sort') {
    return <SortGameBoard />;
  }

  return <GameBoard />;
}

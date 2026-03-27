import React from 'react';
import { useGameStore } from '../store/gameStore';
import { QueueVisualization } from './QueueVisualization';
import { StackVisualization } from './StackVisualization';

/**
 * Dispatches to the correct structure visualization based on current level.
 */
export function StructureRenderer() {
  const currentLevel = useGameStore((s) => s.currentLevel);

  if (!currentLevel) return null;

  return currentLevel.structure === 'queue' ? (
    <QueueVisualization />
  ) : (
    <StackVisualization />
  );
}

import React, { useEffect, useState } from 'react';
import { useGameStore } from '../store/gameStore';

const DURATION = 4000;

export function AchievementToast() {
  const newAchievement = useGameStore((s) => s.newAchievement);
  const dismissAchievement = useGameStore((s) => s.dismissAchievement);
  const [barWidth, setBarWidth] = useState(100);

  useEffect(() => {
    if (!newAchievement) return;

    // Start progress bar shrinking
    setBarWidth(100);
    const rafId = requestAnimationFrame(() => setBarWidth(0));

    const timer = setTimeout(dismissAchievement, DURATION);
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(rafId);
    };
  }, [newAchievement, dismissAchievement]);

  if (!newAchievement) return null;

  return (
    <div
      className="fixed top-4 right-4 z-50 animate-slide-in-right cursor-pointer"
      onClick={dismissAchievement}
    >
      <div className="bg-gray-800 border border-yellow-500/50 rounded-2xl p-4 shadow-2xl max-w-xs backdrop-blur-sm">
        {/* Top label */}
        <div className="text-yellow-400 text-xs font-bold uppercase tracking-widest mb-2 flex items-center gap-1.5">
          <span>🏅</span> Conquista Desbloqueada!
        </div>

        {/* Body */}
        <div className="flex items-center gap-3">
          <span className="text-4xl">{newAchievement.icon}</span>
          <div>
            <div className="text-white font-bold">{newAchievement.name}</div>
            <div className="text-gray-400 text-xs mt-0.5">
              {newAchievement.description}
            </div>
          </div>
        </div>

        {/* Auto-dismiss progress bar */}
        <div className="mt-3 h-1 bg-gray-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-yellow-400 rounded-full"
            style={{
              width: `${barWidth}%`,
              transition: barWidth === 0 ? `width ${DURATION}ms linear` : 'none',
            }}
          />
        </div>
      </div>
    </div>
  );
}

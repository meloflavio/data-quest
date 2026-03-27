import React from 'react';
import { useGameStore } from '../store/gameStore';
import { LEVELS } from '../game/levels';
import { ClassicLevel, SortLevel } from '../game/engine/types';

// ─── Concept data ─────────────────────────────────────────────────────────────

const QUEUE_CONCEPT = {
  title: 'Queue (Fila) — FIFO',
  icon: '↔',
  colorClass: 'text-blue-400',
  bgClass: 'bg-blue-500/10 border-blue-500/20',
  tagClass: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
  description:
    'Na FILA (FIFO), a ordem de entrada determina a ordem de saída. Você precisou enfileirar os itens na mesma sequência do objetivo. Simples, mas poderoso!',
  insight:
    '💡 Por isso filas são usadas em sistemas que precisam processar tarefas na ordem em que chegaram.',
  useCases: ['Fila de impressão', 'BFS — Busca em Largura', 'Streaming de dados', 'Task queues'],
};

const STACK_CONCEPT = {
  title: 'Stack (Pilha) — LIFO',
  icon: '↕',
  colorClass: 'text-purple-400',
  bgClass: 'bg-purple-500/10 border-purple-500/20',
  tagClass: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
  description:
    'Na PILHA (LIFO), a última coisa que entra é a primeira que sai. Para conseguir a saída certa, você precisou INVERTER a ordem de entrada!',
  insight:
    '💡 Esse comportamento de inversão é exatamente o que acontece em chamadas de função: a última função chamada retorna primeiro.',
  useCases: ['Call stack de funções', 'Ctrl+Z (desfazer)', 'Navegação no browser', 'Avaliação de expressões'],
};

const SORT_CONCEPT = {
  title: 'Estruturas como Ferramentas',
  icon: '🔀',
  colorClass: 'text-green-400',
  bgClass: 'bg-green-500/10 border-green-500/20',
  tagClass: 'bg-green-500/20 text-green-300 border-green-500/30',
  description:
    'No Modo Ordenar, você usou filas e pilhas como ferramentas para reorganizar dados. Cada transferência segue as regras FIFO ou LIFO da estrutura de origem.',
  insight:
    '💡 Algoritmos de ordenação reais (como sorting via pilhas auxiliares) usam exatamente essa lógica de buffers intermediários.',
  useCases: ['Algoritmos de ordenação', 'Undo/Redo systems', 'Parsing de expressões', 'Gerenciamento de memória'],
};

// ─── Result Page ──────────────────────────────────────────────────────────────

export function Result() {
  const gameState = useGameStore((s) => s.gameState);
  const sortGameState = useGameStore((s) => s.sortGameState);
  const currentLevel = useGameStore((s) => s.currentLevel);
  const progress = useGameStore((s) => s.progress);
  const goToHome = useGameStore((s) => s.goToHome);
  const nextLevel = useGameStore((s) => s.nextLevel);
  const restartLevel = useGameStore((s) => s.restartLevel);

  if (!currentLevel) return null;

  const isSort = currentLevel.mode === 'sort';

  // ── Sort mode result ───────────────────────────────────────────────────────
  if (isSort) {
    if (!sortGameState) return null;
    const isWon = sortGameState.status === 'won';
    const currentIndex = LEVELS.findIndex((l) => l.id === currentLevel.id);
    const hasNextLevel = currentIndex >= 0 && currentIndex < LEVELS.length - 1;
    const sortLevel = currentLevel as SortLevel;
    const isPerfect = sortGameState.moves <= sortLevel.optimalMoves;
    const bestScore = progress.levelScores[currentLevel.id] ?? 0;

    const minutes = Math.floor(sortGameState.timeElapsed / 60).toString().padStart(2, '0');
    const seconds = (sortGameState.timeElapsed % 60).toString().padStart(2, '0');

    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center p-4">
        <div className="max-w-2xl w-full space-y-5">

          {/* ── Result header ── */}
          <div className={`text-center p-8 rounded-3xl border ${
            isWon
              ? 'bg-gradient-to-b from-green-500/15 to-transparent border-green-500/25'
              : 'bg-gradient-to-b from-red-500/15 to-transparent border-red-500/25'
          }`}>
            <div className="text-7xl mb-3 select-none">
              {isWon ? (isPerfect ? '🌟' : '🏆') : '💀'}
            </div>
            <h1 className={`text-4xl font-black mb-1 ${isWon ? 'text-green-400' : 'text-red-400'}`}>
              {isWon ? (isPerfect ? 'Ótimo Demais!' : 'Ordenado!') : 'Tente Novamente!'}
            </h1>
            <p className="text-gray-400 text-sm mb-6">{currentLevel.name}</p>

            <div className="flex justify-center gap-8 flex-wrap">
              <div className="text-center">
                <div className="text-3xl font-black text-yellow-400 tabular-nums">{sortGameState.score}</div>
                <div className="text-gray-500 text-xs uppercase tracking-wider">Score</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-black text-blue-400 tabular-nums">{sortGameState.moves}</div>
                <div className="text-gray-500 text-xs uppercase tracking-wider">Movimentos</div>
              </div>
              <div className="text-center">
                <div className={`text-3xl font-black tabular-nums ${isPerfect ? 'text-green-400' : 'text-orange-400'}`}>
                  {sortLevel.optimalMoves}
                </div>
                <div className="text-gray-500 text-xs uppercase tracking-wider">Ótimo</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-black text-green-400 font-mono tabular-nums">{minutes}:{seconds}</div>
                <div className="text-gray-500 text-xs uppercase tracking-wider">Tempo</div>
              </div>
            </div>

            {bestScore > 0 && (
              <div className="mt-4 text-gray-500 text-xs">
                Melhor pontuação: <span className="text-yellow-400 font-bold">{bestScore} pts</span>
              </div>
            )}
          </div>

          {/* ── Concept explanation ── */}
          {isWon && (
            <div className={`p-5 rounded-2xl border ${SORT_CONCEPT.bgClass}`}>
              <h3 className={`font-black text-lg mb-2 flex items-center gap-2 ${SORT_CONCEPT.colorClass}`}>
                <span>{SORT_CONCEPT.icon}</span>
                {SORT_CONCEPT.title}
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed mb-3">{SORT_CONCEPT.description}</p>
              <p className={`text-sm leading-relaxed mb-4 ${SORT_CONCEPT.colorClass}`}>{SORT_CONCEPT.insight}</p>
              <div>
                <div className="text-gray-500 text-xs uppercase font-bold mb-2 tracking-wider">Casos de uso reais:</div>
                <div className="flex flex-wrap gap-2">
                  {SORT_CONCEPT.useCases.map((use) => (
                    <span key={use} className={`px-2.5 py-1 rounded-lg text-xs font-medium border ${SORT_CONCEPT.tagClass}`}>
                      {use}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ── Action buttons ── */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button onClick={restartLevel} className="flex-1 py-3.5 bg-gray-700 hover:bg-gray-600 rounded-2xl font-bold text-sm transition-colors border border-gray-600">
              🔄 Jogar Novamente
            </button>
            {isWon && hasNextLevel && (
              <button onClick={nextLevel} className="flex-1 py-3.5 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-400 hover:to-purple-400 rounded-2xl font-bold text-sm transition-all hover:scale-105 shadow-lg shadow-blue-500/20">
                Próxima Fase →
              </button>
            )}
            <button onClick={goToHome} className="flex-1 py-3.5 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-2xl font-bold text-sm transition-colors">
              🏠 Menu Principal
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ── Classic mode result ────────────────────────────────────────────────────
  if (!gameState) return null;

  const classicLevel = currentLevel as ClassicLevel;
  const isWon = gameState.status === 'won';
  const currentIndex = LEVELS.findIndex((l) => l.id === currentLevel.id);
  const hasNextLevel = currentIndex >= 0 && currentIndex < LEVELS.length - 1;
  const concept = classicLevel.structure === 'queue' ? QUEUE_CONCEPT : STACK_CONCEPT;
  const perfectScore = classicLevel.goal.length * 10;
  const isPerfect = gameState.score >= perfectScore;
  const bestScore = progress.levelScores[currentLevel.id] ?? 0;
  const wrongCount = gameState.outputBay.filter((e) => !e.correct).length;

  const minutes = Math.floor(gameState.timeElapsed / 60).toString().padStart(2, '0');
  const seconds = (gameState.timeElapsed % 60).toString().padStart(2, '0');

  return (
    <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center p-4">
      <div className="max-w-2xl w-full space-y-5">

        {/* ── Result header ── */}
        <div className={`text-center p-8 rounded-3xl border ${
          isWon
            ? 'bg-gradient-to-b from-green-500/15 to-transparent border-green-500/25'
            : 'bg-gradient-to-b from-red-500/15 to-transparent border-red-500/25'
        }`}>
          <div className="text-7xl mb-3 select-none">
            {isWon ? (isPerfect ? '🌟' : '🏆') : '💀'}
          </div>
          <h1 className={`text-4xl font-black mb-1 ${isWon ? 'text-green-400' : 'text-red-400'}`}>
            {isWon ? (isPerfect ? 'Perfeito!' : 'Fase Completa!') : 'Tente Novamente!'}
          </h1>
          <p className="text-gray-400 text-sm mb-6">{currentLevel.name}</p>

          <div className="flex justify-center gap-8 flex-wrap">
            <div className="text-center">
              <div className="text-3xl font-black text-yellow-400 tabular-nums">{gameState.score}</div>
              <div className="text-gray-500 text-xs uppercase tracking-wider">Score</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-black text-blue-400 tabular-nums">{gameState.moves}</div>
              <div className="text-gray-500 text-xs uppercase tracking-wider">Movimentos</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-black text-green-400 font-mono tabular-nums">{minutes}:{seconds}</div>
              <div className="text-gray-500 text-xs uppercase tracking-wider">Tempo</div>
            </div>
            <div className="text-center">
              <div className={`text-3xl font-black tabular-nums ${wrongCount === 0 ? 'text-green-400' : 'text-red-400'}`}>
                {wrongCount}
              </div>
              <div className="text-gray-500 text-xs uppercase tracking-wider">Erros</div>
            </div>
          </div>

          {bestScore > 0 && (
            <div className="mt-4 text-gray-500 text-xs">
              Melhor pontuação: <span className="text-yellow-400 font-bold">{bestScore} pts</span>
            </div>
          )}
        </div>

        {/* ── Concept explanation (on win) ── */}
        {isWon && (
          <div className={`p-5 rounded-2xl border ${concept.bgClass}`}>
            <h3 className={`font-black text-lg mb-2 flex items-center gap-2 ${concept.colorClass}`}>
              <span>{concept.icon}</span>
              {concept.title}
            </h3>
            <p className="text-gray-300 text-sm leading-relaxed mb-3">{concept.description}</p>
            <p className={`text-sm leading-relaxed mb-4 ${concept.colorClass}`}>{concept.insight}</p>
            <div>
              <div className="text-gray-500 text-xs uppercase font-bold mb-2 tracking-wider">Casos de uso reais:</div>
              <div className="flex flex-wrap gap-2">
                {concept.useCases.map((use) => (
                  <span key={use} className={`px-2.5 py-1 rounded-lg text-xs font-medium border ${concept.tagClass}`}>
                    {use}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── Action buttons ── */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button onClick={restartLevel} className="flex-1 py-3.5 bg-gray-700 hover:bg-gray-600 rounded-2xl font-bold text-sm transition-colors border border-gray-600">
            🔄 Jogar Novamente
          </button>
          {isWon && hasNextLevel && (
            <button onClick={nextLevel} className="flex-1 py-3.5 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-400 hover:to-purple-400 rounded-2xl font-bold text-sm transition-all hover:scale-105 shadow-lg shadow-blue-500/20">
              Próxima Fase →
            </button>
          )}
          <button onClick={goToHome} className="flex-1 py-3.5 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-2xl font-bold text-sm transition-colors">
            🏠 Menu Principal
          </button>
        </div>
      </div>
    </div>
  );
}

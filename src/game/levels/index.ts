import { Level, ClassicLevel } from '../engine/types';
import { SORT_LEVELS } from './sortLevels';

// ─── Levels ───────────────────────────────────────────────────────────────────
//
// NEW MECHANIC:
//   availableItems = cards in player's hand (must choose order to input)
//   goal           = desired OUTPUT sequence
//
//   Queue challenge: enqueue cards in the SAME order as goal → FIFO respects input order
//   Stack challenge: push cards in REVERSE of goal           → LIFO flips the order!
//
// This creates real decision-making. Players must internalize FIFO vs LIFO.

const CLASSIC_LEVELS: ClassicLevel[] = [
  // ── Tutorial: Queue ─────────────────────────────────────────────────────
  {
    id: 'tutorial-queue',
    mode: 'classic',
    name: '🎓 Tutorial: Fila',
    structure: 'queue',
    isTutorial: true,
    description: 'Aprenda como funciona uma FILA. Arraste ou clique nos itens para enfileirar!',
    hint: '💡 Na fila (FIFO), o que você enfileirar primeiro sairá primeiro. Enfileire na mesma ordem do objetivo!',
    availableItems: [
      { id: 't1', value: 1, emoji: '🍎' },
      { id: 't2', value: 2, emoji: '🍊' },
      { id: 't3', value: 3, emoji: '🍋' },
    ],
    goal: [
      { id: 't1', value: 1, emoji: '🍎' },
      { id: 't2', value: 2, emoji: '🍊' },
      { id: 't3', value: 3, emoji: '🍋' },
    ],
    tutorialSteps: [
      {
        message: '👋 Bem-vindo ao DataQuest! Você tem itens na mão (embaixo). Deve colocá-los na estrutura e depois retirar na ordem do objetivo.',
      },
      {
        message: '↔ Em uma FILA (Queue), o PRIMEIRO a entrar é o PRIMEIRO a sair — FIFO. Pense numa fila de banco!',
      },
      {
        message: '🎯 Arraste ou clique nos itens da sua mão para ENFILEIRAR. Depois pressione DEQUEUE para retirar o da frente.',
      },
      {
        message: '🚀 A dica: enfileire 🍎, depois 🍊, depois 🍋 — na mesma ordem do objetivo. Boa sorte!',
      },
    ],
  },

  // ── Queue 1: Warm-up ─────────────────────────────────────────────────────
  {
    id: 'queue-1',
    mode: 'classic',
    name: 'Fila Quente',
    structure: 'queue',
    description: 'Enfileire os números na ordem certa e retire todos.',
    hint: '💡 FIFO: enfileire na mesma ordem que o objetivo.',
    availableItems: [
      { id: 'q1a', value: 1, emoji: '①' },
      { id: 'q1b', value: 2, emoji: '②' },
      { id: 'q1c', value: 3, emoji: '③' },
      { id: 'q1d', value: 4, emoji: '④' },
    ],
    goal: [
      { id: 'q1a', value: 1, emoji: '①' },
      { id: 'q1b', value: 2, emoji: '②' },
      { id: 'q1c', value: 3, emoji: '③' },
      { id: 'q1d', value: 4, emoji: '④' },
    ],
  },

  // ── Queue 2: Mixed hand — must pick correct order ────────────────────────
  {
    id: 'queue-2',
    mode: 'classic',
    name: '🃏 Fila Embaralhada',
    structure: 'queue',
    description: 'Sua mão está embaralhada. Enfileire na ordem correta para o objetivo!',
    hint: '💡 Os itens na sua mão estão fora de ordem. Você precisa escolher qual enfileirar primeiro!',
    availableItems: [
      { id: 'q2c', value: 3, emoji: '🍇' },
      { id: 'q2a', value: 1, emoji: '🍎' },
      { id: 'q2d', value: 4, emoji: '🍓' },
      { id: 'q2b', value: 2, emoji: '🍌' },
    ],
    goal: [
      { id: 'q2a', value: 1, emoji: '🍎' },
      { id: 'q2b', value: 2, emoji: '🍌' },
      { id: 'q2c', value: 3, emoji: '🍇' },
      { id: 'q2d', value: 4, emoji: '🍓' },
    ],
  },

  // ── Queue 3: Partial enqueue then dequeue mid-way ────────────────────────
  {
    id: 'queue-3',
    mode: 'classic',
    name: '⚡ Fila Interleave',
    structure: 'queue',
    description: 'Você pode enfileirar e retirar em qualquer ordem. Gerencie bem o fluxo!',
    hint: '💡 Tente enfileirar 1 e 2, depois dequeue 1, depois enfileire 3, dequeue 2... Pense no fluxo!',
    maxMoves: 12,
    availableItems: [
      { id: 'q3b', value: 2, emoji: '🌙' },
      { id: 'q3a', value: 1, emoji: '🚀' },
      { id: 'q3d', value: 4, emoji: '☀️' },
      { id: 'q3c', value: 3, emoji: '⭐' },
      { id: 'q3e', value: 5, emoji: '🌈' },
    ],
    goal: [
      { id: 'q3a', value: 1, emoji: '🚀' },
      { id: 'q3b', value: 2, emoji: '🌙' },
      { id: 'q3c', value: 3, emoji: '⭐' },
      { id: 'q3d', value: 4, emoji: '☀️' },
      { id: 'q3e', value: 5, emoji: '🌈' },
    ],
  },

  // ── Queue 4: Animals — 6 items to sort ──────────────────────────────────
  {
    id: 'queue-4',
    mode: 'classic',
    name: '🦁 Safari Queue',
    structure: 'queue',
    description: '6 animais, ordem específica. Organize a fila certa!',
    hint: '💡 Lembre: FIFO — você precisa enfileirar os animais na exata ordem do objetivo.',
    availableItems: [
      { id: 'q4c', value: 3, emoji: '🐻' },
      { id: 'q4a', value: 1, emoji: '🦁' },
      { id: 'q4e', value: 5, emoji: '🦊' },
      { id: 'q4b', value: 2, emoji: '🐯' },
      { id: 'q4d', value: 4, emoji: '🐺' },
      { id: 'q4f', value: 6, emoji: '🦌' },
    ],
    goal: [
      { id: 'q4a', value: 1, emoji: '🦁' },
      { id: 'q4b', value: 2, emoji: '🐯' },
      { id: 'q4c', value: 3, emoji: '🐻' },
      { id: 'q4d', value: 4, emoji: '🐺' },
      { id: 'q4e', value: 5, emoji: '🦊' },
      { id: 'q4f', value: 6, emoji: '🦌' },
    ],
  },

  // ── Queue 5: Pressure — 7 items, move limit ──────────────────────────────
  {
    id: 'queue-5',
    mode: 'classic',
    name: '🏦 Banco Lotado',
    structure: 'queue',
    description: '7 clientes, limite de movimentos! Cada ação conta.',
    hint: '💡 Com 7 itens, você precisa de exatamente 14 movimentos perfeitos (7 enqueue + 7 dequeue). Sem erros!',
    maxMoves: 16,
    availableItems: [
      { id: 'q5d', value: 4, emoji: '👴' },
      { id: 'q5b', value: 2, emoji: '👩' },
      { id: 'q5f', value: 6, emoji: '🧒' },
      { id: 'q5a', value: 1, emoji: '👨' },
      { id: 'q5g', value: 7, emoji: '👦' },
      { id: 'q5c', value: 3, emoji: '🧔' },
      { id: 'q5e', value: 5, emoji: '👵' },
    ],
    goal: [
      { id: 'q5a', value: 1, emoji: '👨' },
      { id: 'q5b', value: 2, emoji: '👩' },
      { id: 'q5c', value: 3, emoji: '🧔' },
      { id: 'q5d', value: 4, emoji: '👴' },
      { id: 'q5e', value: 5, emoji: '👵' },
      { id: 'q5f', value: 6, emoji: '🧒' },
      { id: 'q5g', value: 7, emoji: '👦' },
    ],
  },

  // ── Tutorial: Stack ──────────────────────────────────────────────────────
  {
    id: 'tutorial-stack',
    mode: 'classic',
    name: '🎓 Tutorial: Pilha',
    structure: 'stack',
    isTutorial: true,
    description: 'Aprenda a PILHA. Atenção: LIFO inverte a ordem! Pense antes de empurrar.',
    hint: '💡 Para o objetivo [🔴, 🟡, 🔵], você deve EMPURRAR na ordem INVERSA: 🔵 primeiro, depois 🟡, depois 🔴!',
    availableItems: [
      { id: 'ts1', value: 1, emoji: '🔴' },
      { id: 'ts2', value: 2, emoji: '🟡' },
      { id: 'ts3', value: 3, emoji: '🔵' },
    ],
    goal: [
      { id: 'ts1', value: 1, emoji: '🔴' },
      { id: 'ts2', value: 2, emoji: '🟡' },
      { id: 'ts3', value: 3, emoji: '🔵' },
    ],
    tutorialSteps: [
      {
        message: '📚 Agora vamos aprender a PILHA (Stack)! A regra é diferente da fila.',
      },
      {
        message: '🔄 Na PILHA, o ÚLTIMO a entrar é o PRIMEIRO a sair — LIFO. Como uma pilha de pratos: você pega sempre pelo topo!',
      },
      {
        message: '🤔 Você quer que a saída seja 🔴, 🟡, 🔵. Para 🔴 sair primeiro, ele precisa estar NO TOPO quando você fizer POP.',
      },
      {
        message: '💡 Solução: empurre 🔵 primeiro, depois 🟡, depois 🔴. O 🔴 ficará no topo e sairá primeiro. INVERTA a ordem!',
      },
    ],
  },

  // ── Stack 1: Learn the reverse ────────────────────────────────────────────
  {
    id: 'stack-1',
    mode: 'classic',
    name: 'Inversão Básica',
    structure: 'stack',
    description: 'Objetivo: 1, 2, 3. Mas você deve empurrar na ordem inversa!',
    hint: '💡 LIFO inverte: empurre 3, 2, 1. O 1 ficará no topo e sairá primeiro.',
    availableItems: [
      { id: 's1a', value: 1, emoji: '①' },
      { id: 's1b', value: 2, emoji: '②' },
      { id: 's1c', value: 3, emoji: '③' },
    ],
    goal: [
      { id: 's1a', value: 1, emoji: '①' },
      { id: 's1b', value: 2, emoji: '②' },
      { id: 's1c', value: 3, emoji: '③' },
    ],
  },

  // ── Stack 2: Harder reverse with 5 items ─────────────────────────────────
  {
    id: 'stack-2',
    mode: 'classic',
    name: '🌈 Torre Arco-Íris',
    structure: 'stack',
    description: 'Monte a torre para que as cores saiam na ordem certa.',
    hint: '💡 Para sair 🟦, 🟩, 🟨, 🟧, 🟥 — você deve empurrar em ordem inversa: 🟥 primeiro!',
    availableItems: [
      { id: 's2a', value: 1, emoji: '🟦' },
      { id: 's2b', value: 2, emoji: '🟩' },
      { id: 's2c', value: 3, emoji: '🟨' },
      { id: 's2d', value: 4, emoji: '🟧' },
      { id: 's2e', value: 5, emoji: '🟥' },
    ],
    goal: [
      { id: 's2a', value: 1, emoji: '🟦' },
      { id: 's2b', value: 2, emoji: '🟩' },
      { id: 's2c', value: 3, emoji: '🟨' },
      { id: 's2d', value: 4, emoji: '🟧' },
      { id: 's2e', value: 5, emoji: '🟥' },
    ],
  },

  // ── Stack 3: Pressure — move limit ───────────────────────────────────────
  {
    id: 'stack-3',
    mode: 'classic',
    name: '⚡ Pilha Veloz',
    structure: 'stack',
    description: 'Limite de movimentos! Planeje antes de empurrar.',
    hint: '💡 Com 4 itens, você precisa de 4 pushes + 4 pops = 8 movimentos. Sem desperdiçar!',
    maxMoves: 10,
    availableItems: [
      { id: 's3a', value: 'A', emoji: '⚡' },
      { id: 's3b', value: 'B', emoji: '🔥' },
      { id: 's3c', value: 'C', emoji: '💎' },
      { id: 's3d', value: 'D', emoji: '🌟' },
    ],
    goal: [
      { id: 's3a', value: 'A', emoji: '⚡' },
      { id: 's3b', value: 'B', emoji: '🔥' },
      { id: 's3c', value: 'C', emoji: '💎' },
      { id: 's3d', value: 'D', emoji: '🌟' },
    ],
  },

  // ── Stack 4: Non-sequential — must choose wisely ─────────────────────────
  {
    id: 'stack-4',
    mode: 'classic',
    name: '🏺 Escavação',
    structure: 'stack',
    description: 'Os artefatos têm valor, a saída não é sequencial. Planeje a pilha!',
    hint: '💡 Objetivo: 💰🗿⚱️🏺🪨. Empurre na ordem inversa: 🪨🏺⚱️🗿💰',
    availableItems: [
      { id: 's4a', value: 1, emoji: '💰' },
      { id: 's4b', value: 2, emoji: '🗿' },
      { id: 's4c', value: 3, emoji: '⚱️' },
      { id: 's4d', value: 4, emoji: '🏺' },
      { id: 's4e', value: 5, emoji: '🪨' },
    ],
    goal: [
      { id: 's4a', value: 1, emoji: '💰' },
      { id: 's4b', value: 2, emoji: '🗿' },
      { id: 's4c', value: 3, emoji: '⚱️' },
      { id: 's4d', value: 4, emoji: '🏺' },
      { id: 's4e', value: 5, emoji: '🪨' },
    ],
  },

  // ── Stack 5: Boss level — 7 items + move limit ───────────────────────────
  {
    id: 'stack-5',
    mode: 'classic',
    name: '🌑 Desafio Lunar',
    structure: 'stack',
    description: '7 fases lunares, limite de movimentos. O teste definitivo de LIFO!',
    hint: '💡 Para 7 itens: empurre tudo em ordem reversa (🌑→🌗), depois pop 7x. São 14 movimentos exatos.',
    maxMoves: 16,
    availableItems: [
      { id: 's5a', value: 1, emoji: '🌗' },
      { id: 's5b', value: 2, emoji: '🌖' },
      { id: 's5c', value: 3, emoji: '🌕' },
      { id: 's5d', value: 4, emoji: '🌔' },
      { id: 's5e', value: 5, emoji: '🌓' },
      { id: 's5f', value: 6, emoji: '🌒' },
      { id: 's5g', value: 7, emoji: '🌑' },
    ],
    goal: [
      { id: 's5a', value: 1, emoji: '🌗' },
      { id: 's5b', value: 2, emoji: '🌖' },
      { id: 's5c', value: 3, emoji: '🌕' },
      { id: 's5d', value: 4, emoji: '🌔' },
      { id: 's5e', value: 5, emoji: '🌓' },
      { id: 's5f', value: 6, emoji: '🌒' },
      { id: 's5g', value: 7, emoji: '🌑' },
    ],
  },
];

// ─── Combined Levels ──────────────────────────────────────────────────────────

export const LEVELS: Level[] = [...CLASSIC_LEVELS, ...SORT_LEVELS];

// ─── Helpers ──────────────────────────────────────────────────────────────────

export const getLevelById = (id: string): Level | undefined =>
  LEVELS.find((l) => l.id === id);

export const getNextLevel = (currentId: string): Level | undefined => {
  const idx = LEVELS.findIndex((l) => l.id === currentId);
  return idx >= 0 && idx < LEVELS.length - 1 ? LEVELS[idx + 1] : undefined;
};

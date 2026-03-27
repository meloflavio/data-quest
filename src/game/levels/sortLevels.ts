import { SortLevel } from '../engine/types';

// ─── Sort Levels ──────────────────────────────────────────────────────────────
//
// Sort Mode rules:
//   Transfer from STACK → takes the TOP  (index 0, LIFO)
//   Transfer from QUEUE → takes the FRONT (index 0, FIFO)
//   Transfer to   STACK → places on TOP   (prepend)
//   Transfer to   QUEUE → places at BACK  (append)
//
// goalOrder: desired final state of goal structure (index 0 = top/front)

export const SORT_LEVELS: SortLevel[] = [

  // ── Tutorial: Basic Transfer ────────────────────────────────────────────────
  {
    id: 'sort-tutorial',
    mode: 'sort',
    name: '🎓 Modo Ordenar: Tutorial',
    description: 'Clique numa estrutura para selecionar, depois clique em outra para transferir o item do topo/frente.',
    hint: '💡 Clique em A (pilha) para selecionar, depois clique em B (fila) para mover 🍎. Repita até vazia!',
    isTutorial: true,
    optimalMoves: 3,
    maxMoves: 8,
    goalStructureId: 'sT-B',
    goalOrder: [
      { id: 'sT1', value: 1, emoji: '🍎' },
      { id: 'sT2', value: 2, emoji: '🍌' },
      { id: 'sT3', value: 3, emoji: '🍊' },
    ],
    sortStructures: [
      {
        id: 'sT-A',
        type: 'stack',
        label: 'A',
        isGoal: false,
        role: 'source',
        initialItems: [
          { id: 'sT1', value: 1, emoji: '🍎' },
          { id: 'sT2', value: 2, emoji: '🍌' },
          { id: 'sT3', value: 3, emoji: '🍊' },
        ],
      },
      {
        id: 'sT-B',
        type: 'queue',
        label: 'B',
        isGoal: true,
        role: 'goal',
        initialItems: [],
      },
    ],
    tutorialSteps: [
      {
        message: '🆕 Bem-vindo ao Modo Ordenar! Aqui você transfere itens entre estruturas para alcançar a ordem objetivo.',
      },
      {
        message: '👆 Clique em uma estrutura para selecioná-la como ORIGEM. Depois clique em outra como DESTINO para transferir.',
      },
      {
        message: '📤 Na PILHA, você sempre pega do TOPO. Na FILA, você sempre pega da FRENTE.',
      },
      {
        message: '🎯 Objetivo: mover 🍎🍌🍊 da Pilha A para a Fila B em ordem. Boa sorte!',
      },
    ],
  },

  // ── Sort 1: Stack Mirror — direct reversal ──────────────────────────────────
  {
    id: 'sort-1',
    mode: 'sort',
    name: '🪞 Pilha Espelho',
    description: 'Transfira os itens da Pilha A para a Pilha B. O LIFO vai inverter a ordem automaticamente!',
    hint: '💡 Pop de A → push em B. A pilha B terá os itens em ordem invertida.',
    optimalMoves: 3,
    maxMoves: 7,
    goalStructureId: 'sort1-B',
    goalOrder: [
      { id: 's1c', value: 3, emoji: '🔵' },
      { id: 's1b', value: 2, emoji: '🟡' },
      { id: 's1a', value: 1, emoji: '🔴' },
    ],
    sortStructures: [
      {
        id: 'sort1-A',
        type: 'stack',
        label: 'A',
        isGoal: false,
        role: 'source',
        initialItems: [
          { id: 's1a', value: 1, emoji: '🔴' },
          { id: 's1b', value: 2, emoji: '🟡' },
          { id: 's1c', value: 3, emoji: '🔵' },
        ],
      },
      {
        id: 'sort1-B',
        type: 'stack',
        label: 'B',
        isGoal: true,
        role: 'goal',
        initialItems: [],
      },
    ],
  },

  // ── Sort 2: Queue Bridge — stack → queue → stack (double reversal) ──────────
  {
    id: 'sort-2',
    mode: 'sort',
    name: '🌉 Ponte de Fila',
    description: '3 estruturas! Use a Fila B como ponte para transferir de A para C. O caminho importa!',
    hint: '💡 Transfira A→B (4 moves), depois B→C (4 moves). A fila preserva ordem; a pilha final fica invertida.',
    optimalMoves: 8,
    maxMoves: 14,
    goalStructureId: 'sort2-C',
    goalOrder: [
      { id: 's2d', value: 4, emoji: '④' },
      { id: 's2c', value: 3, emoji: '③' },
      { id: 's2b', value: 2, emoji: '②' },
      { id: 's2a', value: 1, emoji: '①' },
    ],
    sortStructures: [
      {
        id: 'sort2-A',
        type: 'stack',
        label: 'A',
        isGoal: false,
        role: 'source',
        initialItems: [
          { id: 's2a', value: 1, emoji: '①' },
          { id: 's2b', value: 2, emoji: '②' },
          { id: 's2c', value: 3, emoji: '③' },
          { id: 's2d', value: 4, emoji: '④' },
        ],
      },
      {
        id: 'sort2-B',
        type: 'queue',
        label: 'B',
        isGoal: false,
        role: 'aux',
        initialItems: [],
      },
      {
        id: 'sort2-C',
        type: 'stack',
        label: 'C',
        isGoal: true,
        role: 'goal',
        initialItems: [],
      },
    ],
  },

  // ── Sort 3: Queue Inverter — queue → stack → queue (double inversion) ───────
  {
    id: 'sort-3',
    mode: 'sort',
    name: '🔄 Inversor Duplo',
    description: 'A fila A está em ordem decrescente. Use a pilha como auxiliar para reorganizar na ordem crescente em C!',
    hint: '💡 Dequeue A → push B (4 moves). B fica ordenada com ① no topo. Depois pop B → enqueue C (4 moves).',
    optimalMoves: 8,
    maxMoves: 14,
    goalStructureId: 'sort3-C',
    goalOrder: [
      { id: 's3a', value: 1, emoji: '①' },
      { id: 's3b', value: 2, emoji: '②' },
      { id: 's3c', value: 3, emoji: '③' },
      { id: 's3d', value: 4, emoji: '④' },
    ],
    sortStructures: [
      {
        id: 'sort3-A',
        type: 'queue',
        label: 'A',
        isGoal: false,
        role: 'source',
        initialItems: [
          { id: 's3d', value: 4, emoji: '④' },
          { id: 's3c', value: 3, emoji: '③' },
          { id: 's3b', value: 2, emoji: '②' },
          { id: 's3a', value: 1, emoji: '①' },
        ],
      },
      {
        id: 'sort3-B',
        type: 'stack',
        label: 'B',
        isGoal: false,
        role: 'aux',
        initialItems: [],
      },
      {
        id: 'sort3-C',
        type: 'queue',
        label: 'C',
        isGoal: true,
        role: 'goal',
        initialItems: [],
      },
    ],
  },

  // ── Sort 4: Cross Transfer — interleave from 2 sources to 1 goal ────────────
  {
    id: 'sort-4',
    mode: 'sort',
    name: '🎭 Transferência Cruzada',
    description: 'Itens espalhados entre pilha A e fila B. Ordene tudo na pilha C! Você precisará usar estruturas como buffer.',
    hint: '💡 A tem [②,④] e B tem [①,③]. Para C=[①,②,③,④]: mova ② de A para B, depois ④→C, use B para ordenar o resto.',
    optimalMoves: 6,
    maxMoves: 12,
    goalStructureId: 'sort4-C',
    goalOrder: [
      { id: 'cr1', value: 1, emoji: '🥇' },
      { id: 'cr2', value: 2, emoji: '🥈' },
      { id: 'cr3', value: 3, emoji: '🥉' },
      { id: 'cr4', value: 4, emoji: '🏅' },
    ],
    sortStructures: [
      {
        id: 'sort4-A',
        type: 'stack',
        label: 'A',
        isGoal: false,
        role: 'source',
        initialItems: [
          { id: 'cr2', value: 2, emoji: '🥈' },
          { id: 'cr4', value: 4, emoji: '🏅' },
        ],
      },
      {
        id: 'sort4-B',
        type: 'queue',
        label: 'B',
        isGoal: false,
        role: 'aux',
        initialItems: [
          { id: 'cr1', value: 1, emoji: '🥇' },
          { id: 'cr3', value: 3, emoji: '🥉' },
        ],
      },
      {
        id: 'sort4-C',
        type: 'stack',
        label: 'C',
        isGoal: true,
        role: 'goal',
        initialItems: [],
      },
    ],
  },

  // ── Sort 5: Boss — 5 items scattered, 3 structures ──────────────────────────
  {
    id: 'sort-5',
    mode: 'sort',
    name: '🌑 Boss: Grande Ordenação',
    description: '5 itens espalhados em pilha e fila. Ordene tudo na fila C em ordem crescente. O desafio final!',
    hint: '💡 A=[③⑤①], B=[②④]. Libere ① de A usando B como buffer, depois intercale ②,③,④,⑤ com cuidado.',
    optimalMoves: 8,
    maxMoves: 16,
    goalStructureId: 'sort5-C',
    goalOrder: [
      { id: 'b1', value: 1, emoji: '🌑' },
      { id: 'b2', value: 2, emoji: '🌒' },
      { id: 'b3', value: 3, emoji: '🌓' },
      { id: 'b4', value: 4, emoji: '🌔' },
      { id: 'b5', value: 5, emoji: '🌕' },
    ],
    sortStructures: [
      {
        id: 'sort5-A',
        type: 'stack',
        label: 'A',
        isGoal: false,
        role: 'source',
        initialItems: [
          { id: 'b3', value: 3, emoji: '🌓' },
          { id: 'b5', value: 5, emoji: '🌕' },
          { id: 'b1', value: 1, emoji: '🌑' },
        ],
      },
      {
        id: 'sort5-B',
        type: 'queue',
        label: 'B',
        isGoal: false,
        role: 'aux',
        initialItems: [
          { id: 'b2', value: 2, emoji: '🌒' },
          { id: 'b4', value: 4, emoji: '🌔' },
        ],
      },
      {
        id: 'sort5-C',
        type: 'queue',
        label: 'C',
        isGoal: true,
        role: 'goal',
        initialItems: [],
      },
    ],
  },
];

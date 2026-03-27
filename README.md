# 🎮 DataQuest

> Aprenda Estruturas de Dados de forma interativa, visual e gamificada!

## 🚀 Como rodar

```bash
# 1. Instale as dependências
npm install

# 2. Inicie o servidor de desenvolvimento
npm run dev

# 3. Abra http://localhost:5173 no navegador
```

Para build de produção:
```bash
npm run build
npm run preview
```

## 🧱 Stack

| Tecnologia | Versão | Uso |
|---|---|---|
| React | 18 | Interface |
| TypeScript | 5 | Tipagem |
| Zustand | 4 | Estado global + persistência |
| TailwindCSS | 3 | Estilização |
| Vite | 5 | Build tool |
| @dnd-kit | 6 | Drag and drop (infra inclusa) |

## 🗺 Fases disponíveis

### ↔ Queue (Fila) — FIFO
| # | Fase | Dificuldade |
|---|---|---|
| 1 | 🎓 Tutorial: Fila | Introdutório |
| 2 | Fila Básica | Fácil |
| 3 | Fila de Frutas | Fácil |
| 4 | ⚡ Fila Rápida | Médio (limite movimentos) |
| 5 | Fila de Animais | Médio |
| 6 | 🏦 Fila do Banco | Difícil (limite movimentos) |

### ↕ Stack (Pilha) — LIFO
| # | Fase | Dificuldade |
|---|---|---|
| 1 | 🎓 Tutorial: Pilha | Introdutório |
| 2 | Pilha Básica | Fácil |
| 3 | Torre de Blocos | Fácil |
| 4 | ⚡ Pilha Veloz | Médio (limite movimentos) |
| 5 | 🏺 Arqueologia | Médio |
| 6 | 🌑 Desafio Lunar | Difícil (limite movimentos) |

## 🏆 Conquistas

- 🏆 **Primeira Vitória** — Complete sua primeira fase
- ⭐ **Perfeição!** — Complete sem nenhum erro
- ⚡ **Relâmpago** — Complete em menos de 8 segundos
- ↔️ **Mestre das Filas** — Complete todas as fases Queue
- 📚 **Mestre das Pilhas** — Complete todas as fases Stack
- 💯 **Pontuador Máximo** — Acumule 200 pontos
- 🔮 **Pilha Perfeita** — Stack perfeita sem erros
- 🎮 **DataQuest Completo!** — Complete todas as fases

## 📁 Estrutura do Projeto

```
src/
├── game/
│   ├── engine/
│   │   ├── types.ts          # Tipos globais (GameState, Action, Level…)
│   │   ├── utils.ts          # checkWinCondition
│   │   └── gameReducer.ts    # Reducer principal
│   ├── mechanics/
│   │   ├── queue/queueMechanics.ts   # Lógica FIFO
│   │   └── stack/stackMechanics.ts   # Lógica LIFO
│   └── levels/index.ts       # 12 fases configuradas
├── store/
│   └── gameStore.ts          # Zustand store + achievements + persist
├── hooks/
│   ├── useTimer.ts           # Timer de fase
│   └── useGameEngine.ts      # Ações tipadas (enqueue, dequeue, push, pop)
├── components/
│   ├── GameBoard.tsx         # Layout principal do jogo
│   ├── StructureRenderer.tsx # Seleciona Queue ou Stack visualization
│   ├── QueueVisualization.tsx
│   ├── StackVisualization.tsx
│   ├── HUD.tsx               # Score, movimentos, timer, progresso
│   ├── GoalPanel.tsx         # Painel de objetivo com itens esperados
│   ├── ActionButtons.tsx     # DEQUEUE / POP + Restart
│   ├── FeedbackOverlay.tsx   # Feedback visual (✅ / ❌)
│   ├── LevelSelector.tsx     # Grade de seleção de fases
│   ├── Tutorial.tsx          # Overlay de tutorial guiado
│   └── AchievementToast.tsx  # Toast de conquista desbloqueada
└── pages/
    ├── Home.tsx      # Tela inicial com estatísticas e seleção de fases
    ├── Game.tsx      # Wrapper da tela de jogo
    └── Result.tsx    # Tela de resultado com explicação do conceito
```

## 🎯 Como jogar

1. Selecione uma fase (comece pelos tutoriais!)
2. Observe os elementos na estrutura e o **Objetivo** no painel lateral
3. Pressione **DEQUEUE** (Queue) ou **POP** (Stack) para remover o próximo elemento
4. O elemento removido deve coincidir com o próximo item do Objetivo
5. **+10 pontos** por acerto, **−5 pontos** por erro
6. Complete todos os itens do objetivo para vencer!

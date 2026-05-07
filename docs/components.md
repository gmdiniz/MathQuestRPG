# Inventário de Componentes — MathQuestRPG

## Telas (src/screens/)

| Tela | Arquivo | Descrição | Rota |
|------|---------|-----------|------|
| Splash | `SplashScreen.tsx` | Onboarding animado com mascote. Dois botões navegam para MainApp. | Stack: `Splash` |
| Home (Taverna) | `HomeScreen.tsx` | Resumo diário: stats, streak hero card, WeekStrip, missões, inventário. | Tab: `Home` |
| Map (Reino) | `MapScreen.tsx` | Mapa sinusoidal de mundos/episódios com MapNode. Navega para Session com episodeId. | Tab: `Map` |
| Session (Arena) | `SessionScreen.tsx` | Motor de jogo: questões do JSON, timer 20s, feedback educacional, grid adaptativo, perks flutuantes. | Tab: `Session` |
| Result | `ResultScreen.tsx` | Resultado pós-sessão: estrelas, stats, streak card. | Stack: `Result` |
| Profile (Mago) | `ProfileScreen.tsx` | Perfil do jogador: XP bar dinâmica (nível atual), badges, histórico de sessões. | Tab: `Profile` |
| Settings | `SettingsScreen.tsx` | Configurações: nome, gênero, som, vibração, reset de progresso. | Stack: `Settings` |

## Componentes Reutilizáveis (src/components/)

### AnswerCard
**Arquivo:** `AnswerCard.tsx`
**Props:** `value`, `onPress`, `state`, `isCorrectAnswer`, `disabled`, `keyLabel?`, `eliminated?`
**Descrição:** Cartão de resposta com animação de escala (bounce no acerto, shrink no erro). Muda cor baseado em estado: idle, correct, wrong, eliminated. Texto usa `adjustsFontSizeToFit` (mín 70%) para acomodar respostas longas sem overflow.
**Notas de layout:** O componente não controla sua largura (`alignSelf: stretch`); a largura é definida pelo contêiner pai (50% para grid 2×2 ou 100% para coluna única).
**Dependências:** Reanimated

### HeartLife
**Arquivo:** `HeartLife.tsx`
**Props:** `lives`, `max`, `size`
**Descrição:** Corações SVG representando vidas. Corações cheios = vermelhos, vazios = cinza.
**Dependências:** react-native-svg

### MapNode
**Arquivo:** `MapNode.tsx`
**Props:** `type`, `label`, `state`, `progress?`, `icon?`
**Descrição:** Nó do mapa com 4 tipos (star, crown, chest, boss) e 3 estados (done, current, locked). Estado `current` exibe ring de progresso SVG e badge "INICIE".
**Dependências:** react-native-svg

### Mascot
**Arquivo:** `Mascot.tsx`
**Props:** `mood`, `size`
**Descrição:** Mascote SVG animado com 5 moods: `cast`, `happy`, `excited`, `sad`, `super`. Animação idle via Reanimated.
**Dependências:** Reanimated, react-native-svg

### XPBar
**Arquivo:** `XPBar.tsx`
**Props:** `progress`, `xp`, `xpMax?`, `level`, `style?`, `light?`
**Descrição:** Barra de XP animada com label de nível e texto `xp / xpMax XP`. `xpMax` deve ser passado como `xpRequiredForLevel(player.level)` (custo dinâmico do nível atual). Modo `light` para fundos escuros (texto branco). Usada em ProfileScreen.
**Dependências:** Reanimated, Colors/FontSize/Radius theme

## Sub-componentes Inline (definidos dentro das telas)

| Componente | Tela | Descrição |
|------------|------|-----------|
| `StatStrip` | HomeScreen | Barra de stats (streak, gems, vidas) |
| `WeekStrip` | HomeScreen | 7 círculos de atividade semanal |
| `GoalRow` | HomeScreen | Linha de missão com barra de progresso |
| `InvSlot` | HomeScreen | Slot de inventário com badge de quantidade |
| `SectionLabel` | HomeScreen | Rótulo de seção com ação opcional |
| `MapStatStrip` | MapScreen | Versão compacta do StatStrip para o mapa |
| `ItemSlot` | SessionScreen | Slot de item pressionável com ring de ativo e badge de contagem |
| `GameOverOverlay` | SessionScreen | Overlay de game over com opções de reiniciar ou voltar |
| `NoLivesView` | SessionScreen | Tela de sem vidas com countdown para restauração |
| `SessionContent` | SessionScreen | Motor de sessão (extraído para hooks rodarem condicionalmente) |
| `StatCard` | ResultScreen | Card de estatística pós-sessão |
| `ProfileStat` | ProfileScreen | Stat do header do perfil |
| `BadgeCard` | ProfileScreen | Card de conquista (desbloqueada/bloqueada) |
| `HistoryRow` | ProfileScreen | Linha do histórico de sessões |

## Hooks (src/hooks/)

### useEpisodeSession
**Arquivo:** `useEpisodeSession.ts`
**Parâmetros:** `episode: Episode`
**Retorna:** `question`, `questionIndex`, `total`, `lives`, `streak`, `sessionXP`, `answerState`, `isSessionOver`, `isComplete`, `correctCount`, `streakMax`, `stars`, `handleAnswer`, `handleTimeout`, `restartSession`
**Descrição:** Orquestra uma sessão completa baseada no conteúdo JSON do episódio. Controla estado de resposta, vidas, streak e conclusão. Após cada resposta aguarda `FEEDBACK_DELAY` (9 000 ms) antes de avançar para permitir leitura do feedback educacional.
**Exporta:** `FEEDBACK_DELAY` (constante usada pela SessionScreen para a barra de countdown animada)

### useTimer
**Arquivo:** `useTimer.ts`
**Parâmetros:** `{ duration, onTick?, onExpire? }`
**Retorna:** `{ progress, start, stop, resume, reset }`
**Descrição:** Timer regressivo com animação Reanimated. `progress` é um SharedValue (1→0). `resume` reinicia a partir do tempo restante (usado pelo perk Pausa de 5s). Timer é interrompido ao responder e reiniciado ao trocar de questão.

## Layout da SessionScreen

### Ordem visual (top → bottom)

```
┌──────────────────────────────────────┐
│  HUD: progresso | timer 20s | vidas  │
├──────────────────────────────────────┤
│  🧙 [Balão: feedback da questão    ] │  ← mascote ACIMA do enunciado
│      [████████────────────────────] │  ← countdown decrescente (9s)
│                                      │
│  "NOME DO EPISÓDIO" (label)          │
│  "Enunciado da questão..."           │  ← adjustsFontSizeToFit, 4 linhas máx
│                                      │
│   ┌──────────┐    ┌──────────┐       │
│   │  A: ...  │    │  B: ...  │       │  ← grid 2×2 (respostas ≤ 20 chars)
│   └──────────┘    └──────────┘       │
│   ┌──────────┐    ┌──────────┐       │  ← ou coluna única (> 20 chars)
│   │  C: ...  │    │  D: ...  │       │
│   └──────────┘    └──────────┘       │
├──────────────────────────────────────┤
│       [⏸️]  [💡]  [🛡️]  floating    │  ← perks centralizados, absolute bottom
├──────────────────────────────────────┤
│  Footer: ✓ Correto! +XP  (verde)     │  ← só quando respondido
│        ou ✕ Errado! (vermelho)       │  ← feedback textual no balão, não aqui
└──────────────────────────────────────┘
```

### Regra de grid adaptativo

```typescript
const isLongAnswer = question.options.some(o => String(o.value).length > 20);
// true  → gridColumn (coluna única, largura total)
// false → gridRow + gridItemHalf (2 colunas de 50%)
```

# Agentes — MathQuestRPG

> Este arquivo descreve os "agentes" do sistema no sentido de **atores com responsabilidade e estado próprio** — não AI agents. No contexto desta aplicação local-first, os agentes são módulos de software com papel bem definido no fluxo de dados.

---

## 1. Store Agent (Zustand)

**Arquivo:** `src/store/index.ts`
**Papel:** Único repositório de estado mutável do app. Responsável por toda a lógica de negócio que envolve mudança de estado persistido.

**Estado que gerencia:**
- `player`: PlayerStats (persistido via AsyncStorage)
- `session`: SessionState (ephemeral, reiniciado a cada sessão)

**Ações expostas:**

| Ação | Entrada | Efeito |
|------|---------|--------|
| `addXP(streak)` | streak atual | Calcula ganho (1×–3×), aplica boost se ativo, atualiza xp + level (fórmula progressiva) |
| `completeEpisode(episodeId, stars)` | id + estrelas | Adiciona a completedEpisodes; atualiza episodeStars (mantém melhor) |
| `loseLife()` | — | Decrementa lives; shield absorve sem perder vida; registra livesLastLostAt |
| `checkLivesRestoration()` | — | Restaura vidas com base no tempo decorrido (1 vida a cada 20 min) |
| `checkDailyReset()` | — | Atualiza weekActivity, dailyStreak, missions se novo dia |
| `startSession()` | — | Reinicia session state com lives do player |
| `endSession(entry)` | HistoryEntry | Push no histórico, totalPerfect++, checkAchievements, markTodayActive |
| `checkAchievements()` | — | Avalia badges via evaluateBadges(), merge conservativo |
| `useItem(itemId)` | string | Decrementa inventory, aplica efeito do item |
| `addStarterKit()` | — | Distribui 1–3 itens aleatórios ao iniciar sessão |
| `setName/Gender/Sound/Haptics` | valor | Atualiza preferência do player |
| `resetProgress()` | — | Volta ao DEFAULT_PLAYER mantendo nome/gênero/preferências |

---

## 2. Game Logic Agent

**Arquivos:** `src/game/index.ts`, `src/game/missions.ts`, `src/game/items.ts`, `src/game/achievements.ts`
**Papel:** Motor de regras puras (sem efeitos colaterais). Recebe dados, retorna resultados.

**Responsabilidades:**

| Módulo | Função principal |
|--------|----------------|
| `index.ts` | `calculateXPGain(streak)` → XP (1×–3×); `getLevelFromXP(xp)` → nível (1–40); `xpRequiredForLevel(n)` → custo do nível n; `totalXPForLevel(n)` → XP acumulado; `getTitleForLevel(level, gender)` → título por faixa |
| `missions.ts` | `generateDailyMissions(date)` → DailyMission[] (determinístico por seed) |
| `items.ts` | Catálogo de itens (ITEMS), ordem dos slots (ITEM_SLOTS), inventory padrão |
| `achievements.ts` | `evaluateBadges(player)` → Record<string, boolean> |

**Sistema de XP:**
- Base: 10 XP por acerto
- Multiplicador de streak: 1.0× a 3.0× em steps de 0.5 (cap no streak 5)
- Custo por nível: `n × 300` XP (linear por nível, quadrático acumulado)
- Máximo: nível 40 (≈ 234 000 XP acumulados)

**Entradas:** PlayerStats, streak, nível, data
**Saídas:** ganho de XP, nível, títulos, missões, badges — sempre objetos puros

---

## 3. Content Agent

**Arquivos:** `src/content/index.ts`, `src/content/MUNDO_1_DATASET.json`, `src/content/mundo1/jornada_*.json`
**Papel:** Provedor de conteúdo educacional estático. Mapeia episódios BNCC em estruturas de dados consumíveis.

**Estrutura hierárquica:**
```
World { world_id, world_name, journeys }
  Journey { journey_id, journey_name, episodes }
    Episode { episode_id, episode_name, questions }
      ContentQuestion {
        phase, difficulty, type,       // 'multiple_choice' | 'ordering' | 'fill_in'
        statement, options[],          // { key: 'A'|'B'|'C'|'D', value: string }
        correct_answer, feedback       // feedback educacional para o mascote
      }
```

**API exposta (src/content/index.ts):**
- `getEpisodeById(id)` → Episode | undefined
- `getCurrentEpisode(world, completedEpisodes)` → próximo episódio não concluído
- `AVAILABLE_WORLDS` → lista de mundos disponíveis

**Cobertura atual:** Mundo 1 (1º ano BNCC) — 5 episódios implementados (jornada 1.1), estrutura completa mapeada em `MAPA_ESTRUTURAL_BNCC.md`.

---

## 4. Session Agent (Hook)

**Arquivo:** `src/hooks/useEpisodeSession.ts`
**Papel:** Orquestra o estado local de uma sessão de jogo baseada em conteúdo JSON — o que o Store não precisa saber enquanto o jogador ainda está respondendo.

**Estado que gerencia:**
- `question` (ContentQuestion atual)
- `questionIndex`, `total`
- `answerState` ('idle' | 'correct' | 'wrong' | 'timeout')
- `lives`, `streak`, `sessionXP`
- `correctCount`, `streakMax`, `stars`
- `isComplete`, `isSessionOver`

**Fluxo:**
```
useEpisodeSession(episode)
  → questions = episode.questions

  → handleAnswer(selectedKey):
      correto → addXP(streak) + incrementStreak no store
               → setAnswerState('correct')
               → setTimeout(nextQuestion | setIsComplete, FEEDBACK_DELAY)
      errado  → loseLife() no store
               → setAnswerState('wrong')
               → setTimeout(nextQuestion | setIsSessionOver | setIsComplete, FEEDBACK_DELAY)

  → handleTimeout() → equivale a errar

  → restartSession() → reinicia tudo (usa player.lives atual)
```

**Constante exportada:** `FEEDBACK_DELAY = 9 000` ms — usado pela SessionScreen para animar a barra de countdown no balão do mascote.

**Comunicação com Store:** via `addXP`, `loseLife`, `incrementStreak`, `resetStreak`
**Saída para SessionContent:** estados + handlers

---

## 5. Timer Agent (Hook)

**Arquivo:** `src/hooks/useTimer.ts`
**Papel:** Gerencia o countdown de 20s por questão com animação Reanimated.

**Interface:**
- `start()` — inicia do início (chamado ao trocar de questão)
- `stop()` — para o tick e a animação (chamado ao responder)
- `resume()` — continua do `remainingRef` atual (perk Pausa de 5s)
- `reset()` — volta ao estado inicial
- `progress` — SharedValue Reanimated (1→0, usado para a barra animada no HUD)
- `onTick` callback — atualiza `timerSecs` local para exibir número
- `onExpire` callback — dispara `handleTimeout` no Session Agent

---

## 6. Navigation Agent

**Arquivo:** `src/navigation/index.tsx`
**Papel:** Define a topologia de telas e tipos dos parâmetros.

**Topologia:**
```
Stack:
  Splash
  MainApp → Tab:
    Home
    Map
    Session
    Profile
  Result   (recebe: sessionXP, correctCount, total, episodeId, stars, streakMax)
  Settings
```

**Padrão cross-navigator:** Telas dentro do Tab que precisam navegar para o Stack usam `navigation.getParent()?.navigate(...)`.

---

## Fluxo entre agentes (sessão completa)

```
[SessionContent]
  usa → [Timer Agent] para countdown de 20s por questão
  usa → [Session Agent] para lógica de resposta
    [Session Agent] lê → [Content Agent] (episódio já carregado)
    [Session Agent] chama → [Store Agent] para XP/lives/streak

Ao responder:
  [Session Agent] → setAnswerState → [SessionContent] reage:
    mostra question.feedback no balão do mascote
    anima countdown de FEEDBACK_DELAY (barra decrescente)
    após FEEDBACK_DELAY → [Session Agent] avança questão

[SessionContent] detecta isComplete:
  chama → [Store Agent].completeEpisode() + endSession()
    [Store Agent] chama → [Game Logic].evaluateBadges()
  navega → [Navigation Agent] para Result

[ResultScreen]:
  lê parâmetros da rota para exibir dados
  usa → [Navigation Agent] para reset de rota
```

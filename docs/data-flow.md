# Fluxo de Dados — MathQuestRPG

## Persistência

```
App inicia
  → useStore (Zustand) hidrata de AsyncStorage
  → App.tsx chama checkDailyReset()
      → se dia novo: atualiza weekActivity, dailyStreak, missions
  → SplashScreen exibe enquanto hidrata
  → MainApp renderiza com dados reais
```

## Sessão de jogo (fluxo principal)

```
Jogador pressiona nó no Mapa ou "Iniciar" na Home
  → SessionScreen recebe episodeId (params ou getCurrentEpisode())
  → getEpisodeById(episodeId) carrega Episode do JSON de conteúdo
  → addStarterKit() distribui 1–3 itens aleatórios ao inventário
  → useEpisodeSession(episode) inicializa com as questões do episódio
  → useTimer inicia contagem regressiva de 20s por questão

Jogador responde (múltipla escolha, fill_in ou ordering):
  → handleAnswer(selectedKey)
  → Se correta:
      addXP(streak) → player.xp + level recalculado (fórmula progressiva)
      incrementStreak()
      correctCount++
      setAnswerState('correct')
  → Se errada (ou timeout):
      loseLife() → decrementa lives; shield absorve sem perder vida
      resetStreak()
      setAnswerState('wrong')

Após qualquer resposta (FEEDBACK_DELAY = 9 000 ms):
  → Balão do mascote exibe question.feedback (campo do JSON)
  → Barra de countdown decrescente no balão indica tempo restante
  → Footer mostra ✓/✕ + XP ganho (somente se correto)
  → Após FEEDBACK_DELAY: avança para próxima questão

Ao concluir todas as questões do episódio (isComplete = true):
  → completeEpisode(episodeId, stars) → marca episódio concluído
  → endSession(HistoryEntry) → push em player.history, totalPerfect++
  → checkAchievements() → avalia badges
  → markTodayActive() → weekActivity[6] = true, dailyStreak++
  → navigation.getParent().navigate('Result', { sessionXP, correctCount, total, episodeId, stars, streakMax })

Game Over (lives <= 0 após FEEDBACK_DELAY):
  → Overlay GameOver exibe XP acumulado
  → Opções: reiniciar (se player.lives > 0) ou voltar à Home

ResultScreen:
  → Lê parâmetros da rota (sessionXP, correctCount, total, stars)
  → Botão "Continuar" → navega para Map
  → Botão "Praticar mais" → nova sessão do mesmo episódio

Ao fechar o app:
  → Zustand persist escreve player no AsyncStorage automaticamente
```

## Carregamento de Conteúdo

```
src/content/index.ts
  → importa MUNDO_1_DATASET.json (dataset compilado do Mundo 1)
  → getEpisodeById(episodeId: string) → Episode | undefined
  → getCurrentEpisode(world, completedEpisodes) → Episode do próximo ep. não concluído
  → AVAILABLE_WORLDS → lista de mundos disponíveis

Estrutura hierárquica do conteúdo:
  World { world_id, journeys: Journey[] }
  Journey { journey_id, episodes: Episode[] }
  Episode { episode_id, episode_name, questions: ContentQuestion[] }
  ContentQuestion {
    phase, difficulty, type,       // 'multiple_choice' | 'ordering' | 'fill_in'
    statement, options[],          // { key, value }
    correct_answer, feedback       // feedback educacional exibido pelo mascote
  }
```

## Sistema de XP e Níveis (progressivo)

```
Ganho por questão: calculateXPGain(streak)
  streak 1 → 10 XP  (1.0×)
  streak 2 → 15 XP  (1.5×)
  streak 3 → 20 XP  (2.0×)
  streak 4 → 25 XP  (2.5×)
  streak 5+ → 30 XP (3.0× — cap)

Custo para subir do nível n para n+1: n × 300 XP  (cresce linearmente)
XP acumulado para alcançar nível n: n × (n–1) / 2 × 300

Exemplos:
  nível 2  → precisa de    300 XP acumulados
  nível 5  → precisa de  3 000 XP acumulados
  nível 10 → precisa de 13 500 XP acumulados
  nível 20 → precisa de 57 000 XP acumulados
  nível 40 → precisa de 234 000 XP acumulados (máximo)

getLevelFromXP(xp): loop de verificação contra totalXPForLevel(n)
```

## Restauração de vidas

```
Cada 20 minutos (LIFE_RESTORE_MS):
  → Calculado em checkLivesRestoration()
  → Chamado ao focar HomeScreen e ao abrir SessionScreen
  → Fórmula: elapsed / LIFE_RESTORE_MS = vidas a restaurar
  → Atualiza player.lives e player.livesLastLostAt
```

## Missões diárias

```
checkDailyReset() (chamado no App.tsx ao iniciar):
  → compara player.lastLoginDate com today
  → se novo dia: generateDailyMissions(today)
      → seed determinístico por data (hash simples)
      → seleciona 3 missões do MISSION_POOL
  → missões são armazenadas em player.missions
```

## Itens e inventário

```
player.inventory: Record<ItemId, number>
  → DEFAULT_INVENTORY: { time_pause: 2, sparkle: 3, shield: 1, potion: 1, dica: 2 }
  → addStarterKit() adiciona 1–3 itens aleatórios ao iniciar cada sessão

useItem(itemId) no store:
  → decrementa inventory[itemId]
  → aplica efeito imediato no state (vidas, XP, sessão)

Itens disponíveis (ITEM_SLOTS):
  time_pause  → pausa o timer por 5s (component-side)
  dica        → elimina 2 opções erradas (component-side)
  shield      → absorve próximo erro sem perder vida
  potion      → restaura 1 vida
  sparkle     → +20 XP imediato
```

## Estado da sessão vs estado do jogador

| Campo | Onde vive | Persistido |
|-------|-----------|------------|
| lives (durante sessão) | useEpisodeSession.lives | Não |
| lives (entre sessões) | player.lives | Sim |
| streak (durante sessão) | useEpisodeSession.streak | Não |
| xp | player.xp | Sim |
| level | player.level (derivado de xp) | Sim |
| completedEpisodes | player.completedEpisodes | Sim |
| episodeStars | player.episodeStars | Sim |
| history | player.history (max 20) | Sim |
| badges | player.badges | Sim |
| missions | player.missions | Sim |
| shieldActive | session.shieldActive | Não |
| isXPBoostActive | session.isXPBoostActive | Não |

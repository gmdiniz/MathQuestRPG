// Centralização de todos os textos da aplicação em português brasileiro.
// Organizado por contexto/tela. Referenciado nos componentes via import.

export const t = {

  // ── Comum ────────────────────────────────────────────────────────────
  common: {
    back:          '←',
    close:         '✕',
    cancel:        'Cancelar',
    confirm:       'Confirmar',
    backToHome:    'Voltar ao Início',
    xpUnit:        'XP',
    days:          'dias',
    gems:          'cristais',
    level:         'nível',
    lives:         'vidas',
  },

  // ── Dias da semana (Seg=0 … Dom=6) ───────────────────────────────────
  weekDays: ['S', 'T', 'Q', 'Q', 'S', 'S', 'D'] as const,

  // ── Splash ───────────────────────────────────────────────────────────
  splash: {
    title:       'MateQuest',
    subtitle:    'A JORNADA DO HERÓI DA MATEMÁTICA',
    body:        'Lance feitiços, decifre runas e torne-se mestre dos números.',
    btnStart:    'Iniciar a jornada',
    btnReturn:   'Já sou um mago',
  },

  // ── Home ─────────────────────────────────────────────────────────────
  home: {
    greeting:         (name: string) => `Saudações, ${name}`,
    subtitleMago:     'Seu poder arcano está em ascensão',
    subtitleMaga:     'Sua aura mágica está em ascensão',
    streakBadge:      '🔥  SEQUÊNCIA ARCANA',
    streakHint:       'Não quebre o feitiço! Falta 1 lição hoje.',
    sectionLesson:    'Continue sua jornada',
    sectionMissions:  'Missões diárias',
    missionsAction:   'Ver tudo',
    missionsEmpty:    'Missões sendo preparadas...',
    sectionInventory: 'Inventário rápido',
    inventoryEmpty:   'Inventário vazio',
    sectionArena:     'Arena atual',
    arenaTitle:       'Liga Dourada · 3º',
    arenaSub:         'Faltam 4 dias · top 5 ascende',
    episodeLabel:     (journeyName: string) => `JORNADA · ${journeyName.toUpperCase()}`,
    livesRestoreMin:  (mins: number) => `${mins} min`,
  },

  // ── Session (Arena) ──────────────────────────────────────────────────
  session: {
    episodeLabel:        (name: string) => `EPISÓDIO · ${name.toUpperCase()}`,
    fillInPlaceholder:   'Digite a resposta...',
    confirm:             'Confirmar',
    noLivesTitle:        'Sem vidas',
    noLivesSub:          'Próxima vida em',
    noLivesHint:         '1 vida a cada 20 minutos',
    gameOverTitle:       'Sessão Encerrada',
    gameOverXP:          (xp: number) => `+${xp} XP conquistados`,
    gameOverRetry:       'Tentar Novamente',
    gameOverNoLives:     'Sem vidas restantes',
    bubbleCorrect:       (xp: number) => `🎉 Feitiço lançado! +${xp} XP`,
    bubbleWrong:         '😔 Não foi dessa vez...',
    bubbleCombo:         (streak: number) => `🔥 Combo ×${streak}! Continue!`,
    bubbleIdle:          'Conjure a resposta certa!',
    feedbackCorrect:     'Feitiço lançado!',
    feedbackWrong:       'Errou esta vez',
    feedbackXP:          (xp: number, streak: number) => `+${xp} XP · combo ${streak}`,
    feedbackAnswer:      (answer: string) => `A resposta era ${answer}`,
    pauseBanner:         '⏸  Timer pausado por 5s',
  },

  // ── Result ───────────────────────────────────────────────────────────
  result: {
    title:           'Episódio Concluído!',
    sub:             (name: string) => name,
    statXP:          'XP',
    statAccuracy:    'acertos',
    statCombo:       'combo máx',
    streakLabel:     (days: number) => `Sequência: ${days} dias`,
    streakSub:       'Continue sua jornada, jovem mago!',
    nextEpisodeLine: (name: string) => `Próximo: ${name}`,
    starsEarned:     (n: number) => `${n} estrela${n !== 1 ? 's' : ''}`,
    unlockBadge:     '✦  EPISÓDIO DESBLOQUEADO',
    btnPrimary:      'Continuar jornada',
    btnAdvanced:     'Próximo episódio',
    btnPractice:     'Praticar mais',
  },

  // ── Map (Reino) ──────────────────────────────────────────────────────
  map: {
    journeyLabel:    'JORNADA DO MAGO',
    journeyTitle:    'Reino da Matemática',
    nodeStart:       'INICIE',
    worldsComingSoon: 'Mundos em breve',
    episodesProgress: (done: number, total: number) => `${done}/${total} episódios`,
  },

  // ── Profile (Mago) ───────────────────────────────────────────────────
  profile: {
    headerTitle:      'GRIMÓRIO DO MAGO',
    levelProgress:    (current: number, next: number) => `Nível ${current} → ${next}`,
    xpProgress:       (current: number, max: number) => `${current} / ${max} XP`,
    xpToAscend:       (remaining: number) => `Faltam ${remaining} XP para ascender`,
    sectionAchievements: 'CONQUISTAS',
    achievementsAction:  'Ver todas',
    sectionHistory:   'CRÔNICAS RECENTES',
    historyEmpty:     'Nenhuma sessão registrada ainda',
    statDays:         'dias',
    statXP:           'XP',
    statGems:         'cristais',
    statLevel:        'nível',
    dateToday:        'Hoje',
    dateYesterday:    'Ontem',
    dateAgo:          (days: number) => `${days} dias atrás`,
  },

  // ── Settings ─────────────────────────────────────────────────────────
  settings: {
    headerTitle:        'Configurações',
    sectionIdentity:    'IDENTIDADE',
    labelName:          'Nome',
    placeholderName:    'Seu nome',
    labelCharacter:     'Personagem',
    optionMago:         '🧙 Mago',
    optionMaga:         '🧙‍♀️ Maga',
    sectionPrefs:       'PREFERÊNCIAS',
    labelSound:         'Sons',
    labelHaptics:       'Vibração',
    sectionProgress:    'PROGRESSO',
    resetBtn:           'Reiniciar jornada',
    resetHint:          'Apaga XP, episódios, missões e histórico. Nome e preferências são mantidos.',
    resetAlertTitle:    'Reiniciar jornada',
    resetAlertMsg:      'Todo o progresso (XP, episódios, missões, histórico) será apagado. Esta ação não pode ser desfeita.',
    resetAlertConfirm:  'Reiniciar',
    sectionAbout:       'SOBRE',
    labelVersion:       'Versão',
  },

  // ── XPBar ────────────────────────────────────────────────────────────
  xpBar: {
    level: (n: number) => `Nível ${n}`,
  },
} as const;

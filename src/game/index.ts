// ─────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────

export type Operation = 'add' | 'subtract' | 'multiply' | 'divide' | 'linear';

export interface Question {
  expression: string;
  answer: number;
  options: number[];
}

export interface Elo {
  id: number;
  name: string;
  icon: string;
  description: string;
  operation: Operation;
  maxNumber: number;
  unlockRequirement: string;
  color: string;
  bgGradient: [string, string];
}

export interface DailyMission {
  id: string;
  label: string;
  current: number;
  target: number;
  rewardGems: number;
}

export interface HistoryEntry {
  episodeName: string;
  xp: number;
  correct: number;
  total: number;
  stars: number;
  date: string;
  perfect: boolean;
}

export interface PlayerStats {
  xp: number;
  level: number;
  streak: number;
  dailyStreak: number;
  lives: number;
  livesLastLostAt: number; // ms timestamp; 0 = lives are full
  gems: number;
  currentEloId: number;
  totalCorrect: number;
  totalSessions: number;
  totalPerfect: number;
  name: string;
  gender: 'mago' | 'maga';
  inventory: Record<string, number>;
  missions: DailyMission[];
  lastLoginDate: string;
  weekActivity: boolean[];
  eloProgress: Record<number, number>;
  history: HistoryEntry[];
  badges: Record<string, boolean>;
  sound: boolean;
  haptics: boolean;
  completedEpisodes: string[];
  episodeStars: Record<string, number>;
}

// ─────────────────────────────────────────────
// Elos (Fases)
// ─────────────────────────────────────────────

export const ELOS: Elo[] = [
  {
    id: 1,
    name: 'Vale da Soma',
    icon: '🌿',
    description: 'Soma simples até 20',
    operation: 'add',
    maxNumber: 20,
    unlockRequirement: 'Disponível desde o início',
    color: '#1D9E75',
    bgGradient: ['#1D9E75', '#5DCAA5'],
  },
  {
    id: 2,
    name: 'Planalto da Subtração',
    icon: '🏔️',
    description: 'Subtração até 20',
    operation: 'subtract',
    maxNumber: 20,
    unlockRequirement: '5 streaks no Vale',
    color: '#378ADD',
    bgGradient: ['#185FA5', '#378ADD'],
  },
  {
    id: 3,
    name: 'Templo da Multiplicação',
    icon: '🏛️',
    description: 'Multiplicação até 5×5',
    operation: 'multiply',
    maxNumber: 5,
    unlockRequirement: '10 partidas no Planalto',
    color: '#D85A30',
    bgGradient: ['#993C1D', '#D85A30'],
  },
  {
    id: 4,
    name: 'Deserto da Divisão',
    icon: '🏜️',
    description: 'Divisão por 1–5 com resultado exato',
    operation: 'divide',
    maxNumber: 5,
    unlockRequirement: '15 acertos no Templo',
    color: '#BA7517',
    bgGradient: ['#854F0B', '#EF9F27'],
  },
  {
    id: 5,
    name: 'Caverna das Equações',
    icon: '🕸️',
    description: 'Equações simples (x + n = m)',
    operation: 'linear',
    maxNumber: 15,
    unlockRequirement: 'Nível 5 + 5 vitórias seguidas',
    color: '#7F77DD',
    bgGradient: ['#3C3489', '#7F77DD'],
  },
  {
    id: 6,
    name: 'Torre dos Parênteses',
    icon: '🗼',
    description: 'Prioridade de operadores',
    operation: 'multiply',
    maxNumber: 10,
    unlockRequirement: '300 XP acumulados',
    color: '#D4537E',
    bgGradient: ['#993556', '#D4537E'],
  },
];

// ─────────────────────────────────────────────
// Question Generator
// ─────────────────────────────────────────────

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function generateDistractors(correct: number, count = 3): number[] {
  const distractors = new Set<number>();
  const offsets = [-3, -2, -1, 1, 2, 3, 4, -4, 5, -5];
  const shuffled = shuffle(offsets);
  for (const offset of shuffled) {
    const candidate = correct + offset;
    if (candidate > 0 && candidate !== correct) {
      distractors.add(candidate);
      if (distractors.size >= count) break;
    }
  }
  let extra = 1;
  while (distractors.size < count) {
    if (extra !== correct) distractors.add(extra);
    extra++;
  }
  return Array.from(distractors).slice(0, count);
}

export function generateQuestion(elo: Elo): Question {
  let a: number, b: number, answer: number, expression: string;

  switch (elo.operation) {
    case 'add': {
      a = randomInt(1, elo.maxNumber - 1);
      b = randomInt(1, elo.maxNumber - a);
      answer = a + b;
      expression = `${a} + ${b} = ?`;
      break;
    }
    case 'subtract': {
      a = randomInt(2, elo.maxNumber);
      b = randomInt(1, a - 1);
      answer = a - b;
      expression = `${a} - ${b} = ?`;
      break;
    }
    case 'multiply': {
      a = randomInt(1, elo.maxNumber);
      b = randomInt(1, elo.maxNumber);
      answer = a * b;
      expression = `${a} × ${b} = ?`;
      break;
    }
    case 'divide': {
      b = randomInt(1, elo.maxNumber);
      answer = randomInt(1, elo.maxNumber);
      a = answer * b;
      expression = `${a} ÷ ${b} = ?`;
      break;
    }
    case 'linear': {
      // ___ + n = m  →  answer = m - n
      const n = randomInt(1, elo.maxNumber - 1);
      const x = randomInt(1, elo.maxNumber - n);
      answer = x;
      expression = `___ + ${n} = ${x + n}`;
      break;
    }
  }

  const distractors = generateDistractors(answer!);
  const options = shuffle([answer!, ...distractors]);

  return { expression: expression!, answer: answer!, options };
}

// ─────────────────────────────────────────────
// XP & Level Logic
// ─────────────────────────────────────────────

export const XP_PER_CORRECT = 10;
export const MAX_LIVES = 3;
export const MAX_LEVEL = 40;
export const XP_LEVEL_BASE = 300; // custo base: nível n→n+1 custa n × XP_LEVEL_BASE
export const XP_PER_ELO = 300;
export const LIFE_RESTORE_MS = 20 * 60 * 1000; // 1 vida a cada 20 minutos

// XP necessário para subir do nível n para n+1
export function xpRequiredForLevel(level: number): number {
  return XP_LEVEL_BASE * level;
}

// XP acumulado total para alcançar o nível n (nível 1 = 0 XP)
export function totalXPForLevel(level: number): number {
  return XP_LEVEL_BASE * (level * (level - 1)) / 2;
}

// Multiplier de streak: 1× a 3× (steps de 0.5 por nível de streak, cap em streak 5)
export function calculateXPGain(streak: number): number {
  const s = Math.max(streak, 1);
  const multiplier = 1 + 0.5 * Math.min(s - 1, 4); // 1.0 | 1.5 | 2.0 | 2.5 | 3.0
  return Math.round(XP_PER_CORRECT * multiplier);
}

export function getLevelFromXP(xp: number): number {
  let level = 1;
  while (level < MAX_LEVEL && xp >= totalXPForLevel(level + 1)) {
    level++;
  }
  return level;
}

export function getXPProgressInLevel(xp: number): number {
  const level = getLevelFromXP(xp);
  return xp - totalXPForLevel(level);
}

export function getXPProgressPercent(xp: number): number {
  const level = getLevelFromXP(xp);
  if (level >= MAX_LEVEL) return 1;
  return getXPProgressInLevel(xp) / xpRequiredForLevel(level);
}

// Títulos por faixa de nível (1–40)
const TITLE_TIERS: Array<{ max: number; mago: string; maga: string }> = [
  { max: 4,  mago: 'Aprendiz',    maga: 'Aprendiz'    }, // 1–4
  { max: 9,  mago: 'Iniciado',    maga: 'Iniciada'    }, // 5–9
  { max: 14, mago: 'Estudioso',   maga: 'Estudiosa'   }, // 10–14
  { max: 19, mago: 'Arcano',      maga: 'Arcana'      }, // 15–19
  { max: 24, mago: 'Evocador',    maga: 'Evocadora'   }, // 20–24
  { max: 29, mago: 'Conjurador',  maga: 'Conjuradora' }, // 25–29
  { max: 34, mago: 'Encantador',  maga: 'Encantadora' }, // 30–34
  { max: 39, mago: 'Sábio',       maga: 'Sábia'       }, // 35–39
  { max: 40, mago: 'Arquimago',   maga: 'Arquimaga'   }, // 40
];

export function getTitleForLevel(level: number, gender: 'mago' | 'maga'): string {
  const tier = TITLE_TIERS.find(t => level <= t.max) ?? TITLE_TIERS[TITLE_TIERS.length - 1];
  return tier[gender];
}

export function getMascotMood(streak: number): 'idle' | 'happy' | 'excited' | 'sad' {
  if (streak === 0) return 'sad';
  if (streak >= 5) return 'excited';
  if (streak >= 2) return 'happy';
  return 'idle';
}

export const MASCOT_EMOJI: Record<ReturnType<typeof getMascotMood>, string> = {
  idle: '🧙',
  happy: '🧙',
  excited: '🧙',
  sad: '🧙',
};

export const PERKS = {
  timePause: { label: 'Pausa', icon: '⏸️', maxPerSession: 1 },
  hint: { label: 'Dica', icon: '💡', maxPerDay: 2 },
  xpBoost: { label: '2× XP', icon: '⚡', maxPerSession: 1, duration: 30 },
} as const;

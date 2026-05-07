import { DailyMission } from './index';

interface MissionTemplate {
  id: string;
  label: string;
  target: number;
  rewardGems: number;
}

const MISSION_POOL: MissionTemplate[] = [
  { id: 'xp_30',       label: 'Ganhe 30 XP hoje',          target: 30,  rewardGems: 5  },
  { id: 'xp_50',       label: 'Ganhe 50 XP hoje',          target: 50,  rewardGems: 8  },
  { id: 'xp_100',      label: 'Ganhe 100 XP hoje',         target: 100, rewardGems: 15 },
  { id: 'sessions_2',  label: 'Complete 2 sessões',         target: 2,   rewardGems: 5  },
  { id: 'sessions_3',  label: 'Complete 3 sessões',         target: 3,   rewardGems: 8  },
  { id: 'correct_10',  label: 'Acerte 10 questões',        target: 10,  rewardGems: 5  },
  { id: 'correct_20',  label: 'Acerte 20 questões',        target: 20,  rewardGems: 8  },
  { id: 'perfect_1',   label: 'Complete 1 lição perfeita', target: 1,   rewardGems: 10 },
  { id: 'streak_3',    label: 'Faça um combo de 3',        target: 3,   rewardGems: 5  },
  { id: 'streak_5',    label: 'Faça um combo de 5',        target: 5,   rewardGems: 8  },
];

// Deterministic shuffle using a linear congruential generator seeded by the date.
function seededPick<T>(pool: T[], count: number, seed: number): T[] {
  let s = (Math.abs(seed) || 1) >>> 0;
  const next = () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 0xffffffff;
  };
  const arr = [...pool];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr.slice(0, count);
}

export function generateDailyMissions(dateStr: string): DailyMission[] {
  // Hash the date string (e.g. "2026-05-05") into a stable integer seed.
  const seed = dateStr
    .replace(/-/g, '')
    .split('')
    .reduce((acc, ch) => (Math.imul(acc, 31) + ch.charCodeAt(0)) | 0, 0);

  return seededPick(MISSION_POOL, 3, seed).map((t) => ({
    id: t.id,
    label: t.label,
    current: 0,
    target: t.target,
    rewardGems: t.rewardGems,
  }));
}

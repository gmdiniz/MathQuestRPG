import { PlayerStats } from './index';

export interface Badge {
  id: string;
  icon: string;
  bg: string;
  name: string;
  sub: string;
}

export const BADGES: Badge[] = [
  { id: 'on_fire',   icon: '🔥', bg: '#F8E0E0', name: 'Em chamas', sub: '7 dias seguidos'     },
  { id: 'perfect',   icon: '⭐', bg: '#FBF1D5', name: 'Perfeição',  sub: '5 lições perfeitas'  },
  { id: 'defender',  icon: '🛡️', bg: '#EFE9FA', name: 'Defensor',   sub: 'Sessão sem errar'    },
  { id: 'crowned',   icon: '👑', bg: '#FBF1D5', name: 'Coroado',    sub: 'Jornada 1.1 completa' },
  { id: 'collector', icon: '✨', bg: '#FBF1D5', name: 'Coletor',    sub: '100 cristais'         },
  { id: 'master',    icon: '⚔️', bg: '#F3EFF7', name: 'Mestre',     sub: 'Mundo 1 dominado'     },
];

export function evaluateBadges(player: PlayerStats): Record<string, boolean> {
  return {
    on_fire:   player.dailyStreak >= 7,
    perfect:   player.totalPerfect >= 5,
    defender:  player.totalPerfect >= 1,
    crowned:   player.completedEpisodes.filter(id => id.startsWith('1.1.')).length >= 5,
    collector: player.gems >= 100,
    master:    player.completedEpisodes.length >= 15,
  };
}

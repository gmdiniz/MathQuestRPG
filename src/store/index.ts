import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  PlayerStats,
  HistoryEntry,
  calculateXPGain,
  getLevelFromXP,
  MAX_LIVES,
  LIFE_RESTORE_MS,
} from '../game';
import { generateDailyMissions } from '../game/missions';
import { DEFAULT_INVENTORY, ItemId } from '../game/items';
import { evaluateBadges } from '../game/achievements';

interface SessionState {
  lives: number;
  streak: number;
  sessionXP: number;
  isXPBoostActive: boolean;
  xpBoostEndsAt: number | null;
  shieldActive: boolean;
  perksUsed: {
    timePause: number;
    hint: number;
    xpBoost: number;
  };
}

interface StoreState {
  player: PlayerStats;
  session: SessionState;

  // Player actions
  addXP: (streak: number) => void;
  completeEpisode: (episodeId: string, stars: number) => void;
  resetDailyStreak: () => void;
  incrementDailyStreak: () => void;
  unlockElo: (eloId: number) => void;
  checkDailyReset: () => void;
  markTodayActive: () => void;
  checkLivesRestoration: () => void;
  useItem: (itemId: string) => void;
  addStarterKit: () => void;
  setName: (name: string) => void;
  setGender: (gender: 'mago' | 'maga') => void;
  setSound: (val: boolean) => void;
  setHaptics: (val: boolean) => void;
  resetProgress: () => void;

  // Session actions
  startSession: () => void;
  loseLife: () => void;
  incrementStreak: () => void;
  resetStreak: () => void;
  activateXPBoost: () => void;
  usePerk: (perk: 'timePause' | 'hint' | 'xpBoost') => void;
  endSession: (entry: HistoryEntry) => void;
  checkAchievements: () => void;
}

const DEFAULT_PLAYER: PlayerStats = {
  xp: 0,
  level: 1,
  streak: 0,
  dailyStreak: 0,
  lives: MAX_LIVES,
  livesLastLostAt: 0,
  gems: 0,
  currentEloId: 1,
  totalCorrect: 0,
  totalSessions: 0,
  totalPerfect: 0,
  name: 'Herói',
  gender: 'mago',
  inventory: { ...DEFAULT_INVENTORY },
  missions: [],
  lastLoginDate: '',
  weekActivity: [false, false, false, false, false, false, false],
  eloProgress: {},
  history: [],
  badges: {},
  sound: true,
  haptics: true,
  completedEpisodes: [],
  episodeStars: {},
};

const DEFAULT_SESSION: SessionState = {
  lives: MAX_LIVES,
  streak: 0,
  sessionXP: 0,
  isXPBoostActive: false,
  xpBoostEndsAt: null,
  shieldActive: false,
  perksUsed: { timePause: 0, hint: 0, xpBoost: 0 },
};

function todayISO(): string {
  return new Date().toISOString().split('T')[0];
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      player: DEFAULT_PLAYER,
      session: DEFAULT_SESSION,

      addXP: (streak) => {
        const { session } = get();
        let gain = calculateXPGain(streak);
        if (session.isXPBoostActive && session.xpBoostEndsAt && Date.now() < session.xpBoostEndsAt) {
          gain *= 2;
        }
        set((state) => {
          const newXP = state.player.xp + gain;
          return {
            player: {
              ...state.player,
              xp: newXP,
              level: getLevelFromXP(newXP),
              totalCorrect: state.player.totalCorrect + 1,
            },
            session: {
              ...state.session,
              sessionXP: state.session.sessionXP + gain,
            },
          };
        });
      },

      completeEpisode: (episodeId, stars) =>
        set((state) => ({
          player: {
            ...state.player,
            completedEpisodes: state.player.completedEpisodes.includes(episodeId)
              ? state.player.completedEpisodes
              : [...state.player.completedEpisodes, episodeId],
            episodeStars: {
              ...state.player.episodeStars,
              [episodeId]: Math.max(state.player.episodeStars[episodeId] ?? 0, stars),
            },
          },
        })),

      resetDailyStreak: () =>
        set((state) => ({ player: { ...state.player, dailyStreak: 0 } })),

      incrementDailyStreak: () =>
        set((state) => ({
          player: { ...state.player, dailyStreak: state.player.dailyStreak + 1 },
        })),

      unlockElo: (eloId) =>
        set((state) => ({ player: { ...state.player, currentEloId: eloId } })),

      checkLivesRestoration: () => {
        const { player } = get();
        if (player.lives >= MAX_LIVES || player.livesLastLostAt === 0) return;

        const elapsed = Date.now() - player.livesLastLostAt;
        const livesToRestore = Math.floor(elapsed / LIFE_RESTORE_MS);
        if (livesToRestore <= 0) return;

        const newLives = Math.min(player.lives + livesToRestore, MAX_LIVES);
        const advancedTs = player.livesLastLostAt + livesToRestore * LIFE_RESTORE_MS;

        set((state) => ({
          player: {
            ...state.player,
            lives: newLives,
            livesLastLostAt: newLives >= MAX_LIVES ? 0 : advancedTs,
          },
        }));
      },

      checkDailyReset: () => {
        get().checkLivesRestoration();

        const today = todayISO();
        const { player } = get();

        if (player.lastLoginDate === today) return;

        let daysElapsed = 1;
        if (player.lastLoginDate) {
          const msElapsed =
            new Date(today).getTime() - new Date(player.lastLoginDate).getTime();
          daysElapsed = Math.round(msElapsed / 86_400_000);
        }

        const yesterday = new Date(Date.now() - 86_400_000).toISOString().split('T')[0];
        const playedYesterday =
          player.lastLoginDate === yesterday && player.weekActivity[6];

        const newActivity = [...player.weekActivity];
        const shifts = Math.min(daysElapsed, 7);
        for (let i = 0; i < shifts; i++) {
          newActivity.shift();
          newActivity.push(false);
        }

        set((state) => ({
          player: {
            ...state.player,
            lastLoginDate: today,
            weekActivity: newActivity,
            dailyStreak: playedYesterday ? state.player.dailyStreak : 0,
            missions: generateDailyMissions(today),
          },
        }));
      },

      markTodayActive: () => {
        const { player } = get();
        if (player.weekActivity[6]) return;
        const newActivity = [...player.weekActivity];
        newActivity[6] = true;
        set((state) => ({
          player: {
            ...state.player,
            weekActivity: newActivity,
            dailyStreak: state.player.dailyStreak + 1,
          },
        }));
      },

      useItem: (itemId) => {
        const { player, session } = get();
        const count = player.inventory[itemId] ?? 0;
        if (count <= 0) return;

        const newInventory = { ...player.inventory, [itemId]: count - 1 };

        switch (itemId as ItemId) {
          case 'potion': {
            const newLives = Math.min(player.lives + 1, MAX_LIVES);
            set((state) => ({
              player: {
                ...state.player,
                inventory: newInventory,
                lives: newLives,
                livesLastLostAt: newLives >= MAX_LIVES ? 0 : state.player.livesLastLostAt,
              },
              // Keep session lives in sync
              session: {
                ...state.session,
                lives: Math.min(state.session.lives + 1, MAX_LIVES),
              },
            }));
            break;
          }
          case 'sparkle': {
            const bonus = 20;
            const newXP = player.xp + bonus;
            set((state) => ({
              player: {
                ...state.player,
                inventory: newInventory,
                xp: newXP,
                level: getLevelFromXP(newXP),
              },
              session: {
                ...state.session,
                sessionXP: state.session.sessionXP + bonus,
              },
            }));
            break;
          }
          case 'shield': {
            set((state) => ({
              player: { ...state.player, inventory: newInventory },
              session: { ...state.session, shieldActive: true },
            }));
            break;
          }
          case 'time_pause': {
            // Timer pause effect is handled by SessionContent reacting to this flag.
            // The flag is cleared by the component after the pause ends.
            set((state) => ({
              player: { ...state.player, inventory: newInventory },
              session: {
                ...state.session,
                perksUsed: {
                  ...state.session.perksUsed,
                  timePause: state.session.perksUsed.timePause + 1,
                },
              },
            }));
            break;
          }
          default: {
            set((state) => ({ player: { ...state.player, inventory: newInventory } }));
          }
        }
      },

      addStarterKit: () => {
        const ALL: ItemId[] = ['time_pause', 'sparkle', 'shield', 'potion', 'dica'];
        const shuffled = [...ALL].sort(() => Math.random() - 0.5);
        const count = Math.floor(Math.random() * 3) + 1;
        const granted = shuffled.slice(0, count);
        set((state) => {
          const inv = { ...state.player.inventory };
          for (const id of granted) {
            inv[id] = (inv[id] ?? 0) + 1;
          }
          return { player: { ...state.player, inventory: inv } };
        });
      },

      setName: (name) =>
        set((state) => ({ player: { ...state.player, name } })),

      setGender: (gender) =>
        set((state) => ({ player: { ...state.player, gender } })),

      setSound: (val) =>
        set((state) => ({ player: { ...state.player, sound: val } })),

      setHaptics: (val) =>
        set((state) => ({ player: { ...state.player, haptics: val } })),

      resetProgress: () =>
        set((state) => ({
          player: {
            ...DEFAULT_PLAYER,
            name: state.player.name,
            gender: state.player.gender,
            sound: state.player.sound,
            haptics: state.player.haptics,
          },
          session: DEFAULT_SESSION,
        })),

      startSession: () => {
        const { player } = get();
        set({
          session: {
            ...DEFAULT_SESSION,
            lives: player.lives,
            perksUsed: { timePause: 0, hint: 0, xpBoost: 0 },
          },
        });
      },

      loseLife: () =>
        set((state) => {
          // Shield absorbs the hit without losing a life
          if (state.session.shieldActive) {
            return {
              session: { ...state.session, shieldActive: false, streak: 0 },
              player: { ...state.player, streak: 0 },
            };
          }

          const newPlayerLives = Math.max(state.player.lives - 1, 0);
          return {
            session: {
              ...state.session,
              lives: Math.max(state.session.lives - 1, 0),
              streak: 0,
            },
            player: {
              ...state.player,
              lives: newPlayerLives,
              streak: 0,
              livesLastLostAt:
                state.player.livesLastLostAt === 0 ? Date.now() : state.player.livesLastLostAt,
            },
          };
        }),

      incrementStreak: () =>
        set((state) => ({
          session: { ...state.session, streak: state.session.streak + 1 },
          player: { ...state.player, streak: state.session.streak + 1 },
        })),

      resetStreak: () =>
        set((state) => ({
          session: { ...state.session, streak: 0 },
          player: { ...state.player, streak: 0 },
        })),

      activateXPBoost: () =>
        set((state) => ({
          session: {
            ...state.session,
            isXPBoostActive: true,
            xpBoostEndsAt: Date.now() + 30_000,
          },
        })),

      usePerk: (perk) =>
        set((state) => ({
          session: {
            ...state.session,
            perksUsed: {
              ...state.session.perksUsed,
              [perk]: state.session.perksUsed[perk] + 1,
            },
          },
        })),

      checkAchievements: () => {
        const { player } = get();
        const earned = evaluateBadges(player);
        const newBadges = { ...player.badges };
        let changed = false;
        for (const [id, val] of Object.entries(earned)) {
          if (val && !newBadges[id]) {
            newBadges[id] = true;
            changed = true;
          }
        }
        if (!changed) return;
        set((state) => ({ player: { ...state.player, badges: newBadges } }));
      },

      endSession: (entry) => {
        get().markTodayActive();
        set((state) => ({
          player: {
            ...state.player,
            totalSessions: state.player.totalSessions + 1,
            totalPerfect: state.player.totalPerfect + (entry.perfect ? 1 : 0),
            history: [entry, ...state.player.history].slice(0, 20),
          },
        }));
        get().checkAchievements();
      },
    }),
    {
      name: 'math-quest-player',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ player: state.player }),
      // Deep-merge so new fields missing from old persisted data get defaults
      merge: (persistedState: any, currentState: StoreState): StoreState => ({
        ...currentState,
        player: {
          ...DEFAULT_PLAYER,
          ...persistedState?.player,
          completedEpisodes: persistedState?.player?.completedEpisodes ?? [],
          episodeStars: persistedState?.player?.episodeStars ?? {},
          inventory: {
            ...DEFAULT_PLAYER.inventory,
            ...persistedState?.player?.inventory,
          },
        },
      }),
    }
  )
);

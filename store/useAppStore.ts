import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface UserStats {
  xp: number;
  coins: number;
  streak: number;
  lastStudyDate: string | null;
  ownedItems: string[];
  equippedItems: string[];
  activeBoost: { type: string; expiresAt: number } | null;
  streakFreezes: number;
}

interface AppState {
  stats: UserStats;
  activeSubjectId: string | null;
  activeChapterId: string | null;
  subjects: any[];
  chapters: any[];
  lessons: any[];

  // Actions
  addXp: (amount: number) => void;
  addCoins: (amount: number) => void;
  spendCoins: (amount: number) => boolean;
  updateStreak: () => void;
  buyItem: (itemId: string, price: number) => boolean;
  equipItem: (itemId: string) => void;
  setActiveSubject: (id: string | null) => void;
  setActiveChapter: (id: string | null) => void;
  setSubjects: (s: any[]) => void;
  setChapters: (c: any[]) => void;
  setLessons: (l: any[]) => void;
  completeLesson: (lessonId: string, perfect: boolean) => void;
}

const initialStats: UserStats = {
  xp: 0,
  coins: 80,
  streak: 0,
  lastStudyDate: null,
  ownedItems: [],
  equippedItems: [],
  activeBoost: null,
  streakFreezes: 0,
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      stats: initialStats,
      activeSubjectId: null,
      activeChapterId: null,
      subjects: [],
      chapters: [],
      lessons: [],

      addXp: (amount) =>
        set((state) => ({
          stats: { ...state.stats, xp: state.stats.xp + amount },
        })),

      addCoins: (amount) =>
        set((state) => {
          const boost = state.stats.activeBoost;
          const multi =
            boost?.type === '2x_coins' && Date.now() < boost.expiresAt ? 2 : 1;
          return {
            stats: {
              ...state.stats,
              coins: state.stats.coins + amount * multi,
            },
          };
        }),

      spendCoins: (amount) => {
        const { stats } = get();
        if (stats.coins < amount) return false;
        set({ stats: { ...stats, coins: stats.coins - amount } });
        return true;
      },

      updateStreak: () => {
        const today = new Date().toDateString();
        const { stats } = get();

        if (stats.lastStudyDate === today) return;

        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const wasYesterday = stats.lastStudyDate === yesterday.toDateString();

        set({
          stats: {
            ...stats,
            streak: wasYesterday ? stats.streak + 1 : 1,
            lastStudyDate: today,
          },
        });
      },

      buyItem: (itemId, price) => {
        const ok = get().spendCoins(price);
        if (!ok) return false;

        set((state) => {
          const newOwned = [...state.stats.ownedItems, itemId];
          let newFreezes = state.stats.streakFreezes;
          if (itemId === 'streak_freeze') newFreezes += 1;

          return {
            stats: {
              ...state.stats,
              ownedItems: newOwned,
              streakFreezes: newFreezes,
            },
          };
        });
        return true;
      },

      equipItem: (itemId) =>
        set((state) => {
          const category = itemId.split('_')[0]; // bijv. "hat", "glasses"
          const filtered = state.stats.equippedItems.filter(
            (i) => !i.startsWith(category)
          );
          return {
            stats: {
              ...state.stats,
              equippedItems: [...filtered, itemId],
            },
          };
        }),

      setActiveSubject: (id) => set({ activeSubjectId: id }),
      setActiveChapter: (id) => set({ activeChapterId: id }),
      setSubjects: (s) => set({ subjects: s }),
      setChapters: (c) => set({ chapters: c }),
      setLessons: (l) => set({ lessons: l }),

      completeLesson: (lessonId, perfect) => {
        const { addXp, addCoins, updateStreak } = get();
        updateStreak();
        addXp(perfect ? 25 : 15);
        addCoins(perfect ? 35 : 25); // +25 basis +10 perfect bonus
      },
    }),
    {
      name: 'studyquest-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        stats: state.stats,
        activeSubjectId: state.activeSubjectId,
        activeChapterId: state.activeChapterId,
      }),
    }
  )
);

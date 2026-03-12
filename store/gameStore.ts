import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { calculateNextLevelXp } from '../lib/utils';

interface GameState {
  level: number;
  currentXp: number;
  gold: number;
  gems: number;
  streak: number;
  inventory: string[];
  totalFocusTime: number; // in minutes
  isGhostModeActive: boolean;
  
  // Actions
  setState: (state: Partial<GameState>) => void;
  addXp: (amount: number) => { leveledUp: boolean; newLevel: number };
  addGold: (amount: number) => void;
  addGem: () => void;
  purchaseItem: (itemId: string, cost: number) => boolean;
  incrementStreak: () => void;
  resetStreak: () => void;
  recordSession: (minutes: number) => void;
}

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      level: 1,
      currentXp: 0,
      gold: 0,
      gems: 0,
      streak: 0,
      inventory: ['default-theme'],
      totalFocusTime: 0,
      isGhostModeActive: false,

      setState: (newState) => set(newState),

      addXp: (amount) => {
        const { level, currentXp } = get();
        let newXp = currentXp + amount;
        let newLevel = level;
        let leveledUp = false;
        let xpToNext = calculateNextLevelXp(newLevel);

        // Handle multiple level ups if XP is huge
        while (newXp >= xpToNext) {
          newXp -= xpToNext;
          newLevel++;
          leveledUp = true;
          xpToNext = calculateNextLevelXp(newLevel);
        }

        set({ level: newLevel, currentXp: newXp });
        return { leveledUp, newLevel };
      },

      addGold: (amount) => set((state) => ({ gold: state.gold + amount })),
      
      addGem: () => set((state) => ({ gems: state.gems + 1 })),

      purchaseItem: (itemId, cost) => {
        const { gold, inventory } = get();
        if (gold >= cost && !inventory.includes(itemId)) {
          const updates: Partial<GameState> = { 
            gold: gold - cost, 
            inventory: [...inventory, itemId] 
          };
          if (itemId === 'ghost-mode') {
            updates.isGhostModeActive = true;
          }
          set(updates);
          return true;
        }
        return false;
      },

      incrementStreak: () => set((state) => ({ streak: state.streak + 1 })),
      
      resetStreak: () => set({ streak: 0 }),
      
      recordSession: (minutes) => set((state) => ({ 
        totalFocusTime: state.totalFocusTime + minutes 
      })),
    }),
    {
      name: 'focus-quest-storage',
    }
  )
);
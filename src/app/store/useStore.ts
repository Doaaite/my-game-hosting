// store/useStore.ts
// import create from 'zustand';
import { create } from 'zustand';

import { persist } from 'zustand/middleware';
import { Game } from '../types/game';


type State = {
  query: string;
  setQuery: (q: string) => void;
  selectedCategories: string[]; // category slugs
  toggleCategory: (c: string) => void;
  clearFilters: () => void;
  favorites: string[]; // game ids
  toggleFavorite: (id: string) => void;
  recentlyPlayed: string[]; // game ids
  addRecentlyPlayed: (id: string) => void;
  //   ratings: Record<number, number[]>; // gameId → array of ratings
  // rateGame: (id: number, rating: number) => void;
  ratings: Record<string, number[]>; // gameId → array of ratings
rateGame: (id: string, rating: number) => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
};

export const useStore = create<State>()(
  persist(
    (set, get) => ({
      query: '',
      setQuery: (q) => set({ query: q }),
      selectedCategories: [],
      toggleCategory: (c) => {
        const sel = get().selectedCategories;
        set({ selectedCategories: sel.includes(c) ? sel.filter(x => x !== c) : [...sel, c] });
      },
      clearFilters: () => set({ selectedCategories: [], query: '' }),
      favorites: [],
      toggleFavorite: (id) => {
        const fav = get().favorites;
        set({ favorites: fav.includes(id) ? fav.filter(x => x !== id) : [...fav, id] });
      },
      recentlyPlayed: [],
      addRecentlyPlayed: (id) => {
        const rp = get().recentlyPlayed.filter(x => x !== id);
        set({ recentlyPlayed: [id, ...rp].slice(0, 12) });
      },
      
      ratings: {},
      rateGame: (id, rating) =>
        set((state) => ({
          ratings: {
            ...state.ratings,
            [id]: [...(state.ratings[id] || []), rating],
          },
        })),
            darkMode: false,
      toggleDarkMode: () =>
        set((state) => ({ darkMode: !state.darkMode })),
    }),
    { name: 'game-store' }
  )
);

// 

import { create } from 'zustand'

interface BearState {
  bears: number;
  increase: (by: number) => void;

  selectedCategories: string[];
  setSelectedCategories: (selected: string[]) => void;
}

export const useBearStore = create<BearState>()((set) => ({
  bears: 0,
  increase: (by) => set((state) => ({ bears: state.bears + by })),

  selectedCategories: [],
  setSelectedCategories: (selected) => set(() => ({ selectedCategories: selected })),
}))

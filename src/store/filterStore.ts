import { create } from "zustand";
import { persist } from "zustand/middleware";

interface FilterState {
  hideCompleted: boolean;
  setHideCompleted: (value: boolean) => void;
  resetFilter: () => void;
}

const sessionStorageWrapper = {
  getItem: (name: string) => {
    const item = sessionStorage.getItem(name);
    return item ? JSON.parse(item) : null;
  },
  setItem: (name: string, value: any) => {
    sessionStorage.setItem(name, JSON.stringify(value));
  },
  removeItem: (name: string) => {
    sessionStorage.removeItem(name);
  },
};

export const useFilterStore = create<FilterState>()(
  persist(
    (set) => ({
      hideCompleted: false,
      setHideCompleted: (value) => set({ hideCompleted: value }),
      resetFilter: () => set({ hideCompleted: false }),
    }),
    {
      name: "filter-store",
      storage: sessionStorageWrapper,
    }
  )
);
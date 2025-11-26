import { create } from "zustand";
import { Theme } from "../types/types";

type ThemeState = {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
};

export const useThemeStore = create<ThemeState>((set) => ({
  theme: (localStorage.getItem("theme") as Theme) || Theme.LIGHT,

  toggleTheme: () =>
    set((state) => {
      const newTheme =
        state.theme === Theme.LIGHT ? Theme.DARK : Theme.LIGHT;

      localStorage.setItem("theme", newTheme);
      return { theme: newTheme };
    }),

  setTheme: (theme) => {
    localStorage.setItem("theme", theme);
    set({ theme });
  },
}));

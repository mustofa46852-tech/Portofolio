import { create } from "zustand";
import { STORAGE_KEYS } from "../config/store";
import { safeGet, safeSet } from "../lib/storage";

export type Theme = "light" | "dark";

function initialTheme(): Theme {
  const saved = safeGet(STORAGE_KEYS.theme);
  if (saved === "light" || saved === "dark") return saved;
  try {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  } catch {
    return "light";
  }
}

function apply(theme: Theme) {
  document.documentElement.setAttribute("data-theme", theme);
}

interface ThemeState {
  theme: Theme;
  setTheme: (t: Theme) => void;
  toggle: () => void;
}

const start = initialTheme();
apply(start);

export const useThemeStore = create<ThemeState>((set, get) => ({
  theme: start,
  setTheme: (theme) => {
    apply(theme);
    safeSet(STORAGE_KEYS.theme, theme);
    set({ theme });
  },
  toggle: () => get().setTheme(get().theme === "dark" ? "light" : "dark"),
}));

"use client";

import { createContext, useCallback, useContext, useMemo, useSyncExternalStore, type ReactNode } from "react";

export type Theme = "light" | "dark";

interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

const subscribeToTheme = (onChange: () => void) => {
  const handleStorage = (event: StorageEvent) => {
    if (event.key !== "portfolio-theme") return;
    const nextTheme = event.newValue === "light" ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;
    onChange();
  };

  window.addEventListener("portfolio-theme-change", onChange);
  window.addEventListener("storage", handleStorage);
  return () => {
    window.removeEventListener("portfolio-theme-change", onChange);
    window.removeEventListener("storage", handleStorage);
  };
};

const getThemeSnapshot = (): Theme => document.documentElement.dataset.theme === "light" ? "light" : "dark";
const getServerThemeSnapshot = (): Theme => "dark";

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const theme = useSyncExternalStore(subscribeToTheme, getThemeSnapshot, getServerThemeSnapshot);

  const setTheme = useCallback((nextTheme: Theme) => {
    document.documentElement.dataset.theme = nextTheme;
    try {
      localStorage.setItem("portfolio-theme", nextTheme);
    } catch (error) {
      console.error("Could not save the selected color theme.", error);
    }
    window.dispatchEvent(new Event("portfolio-theme-change"));
  }, []);

  const toggleTheme = useCallback(() => {
    const currentTheme = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
    setTheme(currentTheme === "dark" ? "light" : "dark");
  }, [setTheme]);

  const value = useMemo(() => ({ theme, toggleTheme, setTheme }), [theme, toggleTheme, setTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useTheme = () => {
  const value = useContext(ThemeContext);
  if (!value) throw new Error("useTheme must be used inside ThemeProvider.");
  return value;
};

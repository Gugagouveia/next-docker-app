"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import { COPY, type Language } from "@/constants/i18n";

export const ThemeToggle = ({ language }: { language: Language }) => {
  const { theme, toggleTheme } = useTheme();
  const copy = COPY[language];

  return (
    <button
      aria-label={theme === "dark" ? copy.switchToLight : copy.switchToDark}
      className="theme-toggle"
      onClick={toggleTheme}
      title={theme === "dark" ? copy.switchToLight : copy.switchToDark}
      type="button"
    >
      {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  );
};

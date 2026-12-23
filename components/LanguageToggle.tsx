"use client";

import type { Language } from "@/constants/i18n";

interface LanguageToggleProps {
  language: Language;
  onChange: (language: Language) => void;
}

export const LanguageToggle = ({ language, onChange }: LanguageToggleProps) => (
  <div className="language-toggle" role="group" aria-label={language === "pt" ? "Selecionar idioma" : "Choose language"}>
    <button className={language === "en" ? "selected" : ""} aria-label="EN — English" aria-pressed={language === "en"} onClick={() => onChange("en")} type="button">EN</button>
    <span>/</span>
    <button className={language === "pt" ? "selected" : ""} aria-label="PT — Português" aria-pressed={language === "pt"} onClick={() => onChange("pt")} type="button">PT</button>
  </div>
);

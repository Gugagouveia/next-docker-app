"use client";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { EducationSection } from "@/components/EducationSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { Footer } from "@/components/Footer";
import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { ProfileSection } from "@/components/ProfileSection";
import { ContactSection } from "@/components/ContactSection";
import { SkillsSection } from "@/components/SkillsSection";
import { COPY, type Language } from "@/constants/i18n";
import { usePortfolioMotion } from "@/hooks/usePortfolioMotion";
const ArchitectureLab = dynamic(() => import("@/components/ArchitectureLab"), {
  loading: () => <div className="lab-loading" aria-busy="true">
    <span className="mono">CONNECTION LAB / …</span>
  </div>
});
const subscribeLanguage = (callback: () => void) => {
  const onStorage = (event: StorageEvent) => { if (event.key === "portfolio-language") callback(); };
  window.addEventListener("portfolio-language-change", callback); window.addEventListener("storage", onStorage);
  return () => { window.removeEventListener("portfolio-language-change", callback); window.removeEventListener("storage", onStorage); };
};
let memoryLanguage: Language = "pt";
const languageSnapshot = (): Language => { try { const saved = localStorage.getItem("portfolio-language"); return saved === "en" || saved === "pt" ? saved : memoryLanguage; } catch { return memoryLanguage; } };
export default function Home() {
  const language = useSyncExternalStore(subscribeLanguage, languageSnapshot, (): Language => "pt"); const [activeSection, setActiveSection] = useState("home");
  const setLanguage = useCallback((next: Language) => { memoryLanguage = next; try { localStorage.setItem("portfolio-language", next); } catch { /* Keep the in-memory preference when storage is unavailable. */ } window.dispatchEvent(new Event("portfolio-language-change")); }, []);
  const copy = COPY[language]; usePortfolioMotion(setActiveSection);
  useEffect(() => {
    document.documentElement.lang = language === "pt" ? "pt-BR" : "en"; document.title = copy.pageTitle;
    const updateMeta = (selector: string, content: string) => document.querySelectorAll(selector).forEach(meta => meta.setAttribute("content", content));
    updateMeta('meta[name="description"], meta[property="og:description"], meta[name="twitter:description"]', copy.metaDescription);
    updateMeta('meta[property="og:title"], meta[name="twitter:title"]', copy.pageTitle); updateMeta('meta[property="og:locale"]', language === "pt" ? "pt_BR" : "en_US");
  }, [language, copy]);
  return <><a className="skip-link" href="#main-content">
    {copy.skipToContent}
  </a><Navigation language={language} onChangeLanguage={setLanguage} activeSection={activeSection} /><main className="portfolio-page" id="main-content" tabIndex={-1}>
      <Hero language={language} />
      <ProfileSection language={language} />
      <ExperienceSection language={language} />
      <SkillsSection language={language} />
      <ArchitectureLab language={language} />
      <EducationSection language={language} />
      <ContactSection language={language} />
    </main><Footer language={language} /></>;
}

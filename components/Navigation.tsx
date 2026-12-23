"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { CommandMenu } from "./CommandMenu";
import { LanguageToggle } from "./LanguageToggle";
import { ThemeToggle } from "./ThemeToggle";
import { COPY, type Language } from "@/constants/i18n";
import { DESIGN_COPY } from "@/constants/design-copy";

export function Navigation({ language, onChangeLanguage, activeSection }: { language: Language; onChangeLanguage: (language: Language) => void; activeSection: string; }) {
  const [open, setOpen] = useState(false); const dialog = useRef<HTMLDialogElement>(null); const trigger = useRef<HTMLButtonElement>(null);
  const copy = COPY[language]; const d = DESIGN_COPY[language];
  const links = [["sobre", copy.profile], ["experiencia", copy.experienceNav], ["competencias", copy.skillsNav], ["laboratorio", d.labNav], ["contato", copy.contact]];
  useEffect(() => {
    const element = dialog.current; if (!element || !open) return;
    element.showModal(); const previous = document.body.style.overflow; const triggerElement = trigger.current; document.body.style.overflow = "hidden";
    return () => { element.close(); document.body.style.overflow = previous; triggerElement?.focus(); };
  }, [open]);
  return <><div className="reading-progress" aria-hidden="true" /><header className="portfolio-header">

    <a className="brand" href="#home" aria-label={`GG · Gustavo Gouveia · ${copy.home}`}>
      <span className="monogram" aria-hidden="true">GG<span>↗</span></span>
      <span className="brand-caption">GUSTAVO{" "}<br />GOUVEIA</span>
    </a>

    <nav className="portfolio-nav" aria-label={language === "pt" ? "Navegação principal" : "Main navigation"}>
      {links.map(([id, label]) => <a className={activeSection === id ? "active" : ""} aria-current={activeSection === id ? "location" : undefined} href={`#${id}`} key={id}>
        {label}
        <span />
      </a>)}
    </nav>

    <div className="header-actions">
      <LanguageToggle language={language} onChange={onChangeLanguage} />
      <span className="header-divider" />
      <ThemeToggle language={language} />
      <CommandMenu language={language} onChangeLanguage={onChangeLanguage} />
      <button className="mobile-menu-trigger icon-button" type="button" aria-label={d.menuOpen} aria-haspopup="dialog" aria-expanded={open} ref={trigger} onClick={() => setOpen(true)}>
        <Menu size={20} />
      </button>
    </div>

  </header><dialog id="mobile-navigation" className="mobile-navigation" ref={dialog} onCancel={() => setOpen(false)} onClick={event => { if (event.target === event.currentTarget) setOpen(false); }} onKeyDown={event => {
    if (event.key !== "Tab") return;
    const items = Array.from(event.currentTarget.querySelectorAll<HTMLElement>("a[href],button:not(:disabled)"));
    const first = items[0]; const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
  }} aria-label={d.menuOpen}>

      <div className="mobile-menu-top">
        <span className="monogram">GG<span>↗</span></span>
        <button type="button" className="icon-button" aria-label={d.menuClose} onClick={() => setOpen(false)}>
          <X />
        </button>
      </div>
      <p className="eyebrow">
        {copy.navigationGroup}
      </p>

      <nav>
        {[["home", copy.home], ...links, ["formacao", copy.educationNav]].map(([id, label], index) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
          <span className="mono">0{index + 1}</span>
          {label}
          <ArrowUpRight />
        </a>)}
      </nav>
      <p className="mobile-menu-note">
        {d.sound}
      </p>

    </dialog></>;
}

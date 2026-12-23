"use client";

import { Fragment, useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { ArrowDown, Command, Search, X } from "lucide-react";
import { COPY, type Language } from "@/constants/i18n";
import { SITE_INFO } from "@/constants/content";
import { DESIGN_COPY } from "@/constants/design-copy";
import { useTheme } from "@/components/ThemeProvider";

interface CommandMenuProps {
  language: Language;
  onChangeLanguage: (language: Language) => void;
}

interface CommandItem {
  id: string;
  label: string;
  group: string;
  keywords: string;
  run: () => void;
}

const CV_FILES = {
  pt: { path: "/cv/gustavo-gouveia-pt.pdf", name: "Gustavo-Gouveia-CV-PT.pdf" },
  en: { path: "/cv/gustavo-gouveia-en.pdf", name: "Gustavo-Gouveia-CV-EN.pdf" },
} as const;

export const CommandMenu = ({ language, onChangeLanguage }: CommandMenuProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [navigationTarget, setNavigationTarget] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const commandRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const copy = COPY[language];
  const { theme, toggleTheme } = useTheme();
  const openMenu = useCallback(() => {
    setNavigationTarget(null);
    setQuery("");
    setIsOpen(true);
  }, []);

  const runNavigation = useCallback((sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (!section) return;
    window.history.pushState(null, "", `#${sectionId}`);
    section.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "start" });
    setNavigationTarget(sectionId);
  }, []);

  const downloadCv = useCallback((cvLanguage: Language) => {
    const link = document.createElement("a");
    link.href = CV_FILES[cvLanguage].path;
    link.download = CV_FILES[cvLanguage].name;
    link.click();
  }, []);

  const commands = useMemo<CommandItem[]>(() => [
    { id: "home", label: copy.home, group: copy.navigationGroup, keywords: "home início topo", run: () => runNavigation("home") },
    { id: "profile", label: copy.profile, group: copy.navigationGroup, keywords: "profile perfil sobre about", run: () => runNavigation("sobre") },
    { id: "experience", label: copy.experienceNav, group: copy.navigationGroup, keywords: "experience experiência carreira career", run: () => runNavigation("experiencia") },
    { id: "skills", label: copy.skillsNav, group: copy.navigationGroup, keywords: "skills competências stack", run: () => runNavigation("competencias") },
    { id: "lab", label: DESIGN_COPY[language].labNav, group: copy.navigationGroup, keywords: "laboratório lab playground arquitetura architecture", run: () => runNavigation("laboratorio") },
    { id: "education", label: copy.educationNav, group: copy.navigationGroup, keywords: "education formação", run: () => runNavigation("formacao") },
    { id: "contact", label: copy.contact, group: copy.navigationGroup, keywords: "contact contato", run: () => runNavigation("contato") },
    { id: "cv-pt", label: copy.downloadCvPt, group: copy.resourcesGroup, keywords: "currículo curriculum resume pdf português portuguese", run: () => downloadCv("pt") },
    { id: "cv-en", label: copy.downloadCvEn, group: copy.resourcesGroup, keywords: "currículo curriculum resume pdf english inglês", run: () => downloadCv("en") },
    { id: "language-pt", label: copy.switchToPortuguese, group: copy.preferencesGroup, keywords: "português portuguese idioma language", run: () => onChangeLanguage("pt") },
    { id: "language-en", label: copy.switchToEnglish, group: copy.preferencesGroup, keywords: "english inglês idioma language", run: () => onChangeLanguage("en") },
    { id: "theme", label: theme === "dark" ? copy.switchToLight : copy.switchToDark, group: copy.preferencesGroup, keywords: "theme tema dark escuro light claro", run: toggleTheme },
    { id: "github", label: copy.github, group: copy.socialGroup, keywords: "github código code", run: () => window.open(SITE_INFO.github, "_blank", "noopener,noreferrer") },
    { id: "linkedin", label: copy.linkedin, group: copy.socialGroup, keywords: "linkedin rede social social", run: () => window.open(SITE_INFO.linkedin, "_blank", "noopener,noreferrer") },
    { id: "whatsapp", label: copy.phone, group: copy.socialGroup, keywords: "whatsapp telefone phone", run: () => window.open(SITE_INFO.whatsapp, "_blank", "noopener,noreferrer") },
    { id: "email", label: copy.email, group: copy.socialGroup, keywords: "email e-mail contato mail", run: () => { window.location.href = `mailto:${SITE_INFO.email}`; } },
  ], [copy, downloadCv, language, onChangeLanguage, runNavigation, theme, toggleTheme]);

  const filteredCommands = useMemo(() => {
    const normalize = (text: string) => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase();
    const normalizedQuery = normalize(query.trim());
    if (!normalizedQuery) return commands;
    return commands.filter((command) =>
      normalize(`${command.label} ${command.group} ${command.keywords}`).includes(normalizedQuery),
    );
  }, [commands, query]);

  useEffect(() => {
    const handleShortcut = (event: globalThis.KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        openMenu();
      }
      if (event.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, [openMenu]);

  useEffect(() => {
    if (!isOpen) return;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    inputRef.current?.focus();

    const handleTab = (event: globalThis.KeyboardEvent) => {
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLElement>("input, button:not(:disabled), a[href]"));
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleTab);
    return () => {
      document.removeEventListener("keydown", handleTab);
      document.body.style.overflow = previousOverflow;
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen || !navigationTarget) return;
    const destination = document.getElementById(navigationTarget);
    destination?.setAttribute("tabindex", "-1");
    destination?.focus({ preventScroll: true });
  }, [isOpen, navigationTarget]);

  const selectCommand = (command: CommandItem) => {
    setIsOpen(false);
    command.run();
  };

  const handleDialogKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    const activeIndex = commandRefs.current.findIndex((button) => button === document.activeElement);
    if (activeIndex === -1) {
      event.preventDefault();
      commandRefs.current[event.key === "ArrowDown" ? 0 : filteredCommands.length - 1]?.focus();
      return;
    }
    event.preventDefault();
    const direction = event.key === "ArrowDown" ? 1 : -1;
    const nextIndex = (activeIndex + direction + filteredCommands.length) % filteredCommands.length;
    commandRefs.current[nextIndex]?.focus();
  };

  return (
    <>
      <button
        aria-haspopup="dialog"
        aria-label={`${copy.openCommandMenu} (Ctrl+K / ⌘K)`}
        className="command-trigger"
        onClick={openMenu}
        ref={triggerRef}
        title={`${copy.openCommandMenu} (Ctrl+K / ⌘K)`}
        type="button"
      >
        <Search size={15} />
        <kbd><Command size={11} /> K</kbd>
      </button>
      {isOpen && (
        <div
          className="command-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setIsOpen(false);
          }}
        >
          <div
            aria-describedby="command-description"
            aria-labelledby="command-title"
            aria-modal="true"
            className="command-dialog"
            onKeyDown={handleDialogKeyDown}
            ref={dialogRef}
            role="dialog"
          >
            <header className="command-header">
              <div>
                <h2 id="command-title">{copy.commandTitle}</h2>
                <p id="command-description">{copy.commandDescription}</p>
              </div>
              <button aria-label={copy.close} className="command-close" onClick={() => setIsOpen(false)} type="button">
                <X size={17} />
              </button>
            </header>
            <label className="command-search">
              <Search size={17} />
              <input
                aria-label={copy.commandPlaceholder}
                autoComplete="off"
                onChange={(event) => setQuery(event.target.value)}
                placeholder={copy.commandPlaceholder}
                ref={inputRef}
                type="search"
                value={query}
              />
              <span><kbd>ESC</kbd></span>
            </label>
            <div aria-live="polite" className="sr-only">
              {filteredCommands.length} {copy.commandResults}
            </div>
            {filteredCommands.length ? (
              <div className="command-results">
                {filteredCommands.map((command, index) => (
                  <Fragment key={command.id}>
                    {(index === 0 || filteredCommands[index - 1].group !== command.group) && (
                      <p className="command-group">{command.group}</p>
                    )}
                    <button
                      className="command-item"
                      onClick={() => selectCommand(command)}
                      ref={(element) => { commandRefs.current[index] = element; }}
                      type="button"
                    >
                      <span>{command.label}</span>
                      <ArrowDown size={14} />
                    </button>
                  </Fragment>
                ))}
              </div>
            ) : (
              <p className="command-empty">{copy.noCommandResults}</p>
            )}
            <footer className="command-footer">
              <span><kbd>↑</kbd><kbd>↓</kbd> {copy.commandNavigate}</span>
              <span><kbd>↵</kbd> {copy.commandSelect}</span>
              <span><kbd>ESC</kbd> {copy.close}</span>
            </footer>
          </div>
        </div>
      )}
    </>
  );
};

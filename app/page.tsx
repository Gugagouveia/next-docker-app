"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { EducationSection } from "@/components/EducationSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { Footer } from "@/components/Footer";
import { CommandMenu } from "@/components/CommandMenu";
import { LanguageToggle } from "@/components/LanguageToggle";
import { SkillsSection } from "@/components/SkillsSection";
import { ThemeToggle } from "@/components/ThemeToggle";
import { SITE_INFO } from "@/constants/content";
import { COPY, type Language } from "@/constants/i18n";

export default function Home() {
  const [language, setLanguage] = useState<Language>("pt");
  const copy = COPY[language];

  useEffect(() => {
    const localizedCopy = COPY[language];
    const updateMeta = (selector: string, value: string) => {
      document.querySelectorAll<HTMLMetaElement>(selector).forEach((meta) => {
        meta.setAttribute("content", value);
      });
    };
    document.documentElement.lang = language === "pt" ? "pt-BR" : "en";
    document.title = localizedCopy.pageTitle;
    updateMeta('meta[name="description"]', localizedCopy.metaDescription);
    updateMeta('meta[property="og:title"]', localizedCopy.pageTitle);
    updateMeta('meta[property="og:description"]', localizedCopy.metaDescription);
    updateMeta('meta[property="og:locale"]', language === "pt" ? "pt_BR" : "en_US");
    updateMeta('meta[name="twitter:title"]', localizedCopy.pageTitle);
    updateMeta('meta[name="twitter:description"]', localizedCopy.metaDescription);
  }, [language]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const revealItems = document.querySelectorAll<HTMLElement>("[data-reveal]");
    document.body.classList.add("reveal-ready");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12 },
    );

    revealItems.forEach((item) => observer.observe(item));
    return () => {
      observer.disconnect();
      document.body.classList.remove("reveal-ready");
    };
  }, []);

  return (
    <main className="portfolio-page" id="main-content" tabIndex={-1}>
      <a className="skip-link" href="#main-content">{copy.skipToContent}</a>
      <header className="portfolio-header">
        <Link className="monogram" href="#home" aria-label={language === "pt" ? "Gustavo Gouveia, início" : "Gustavo Gouveia, home"}>GG<span>.</span></Link>
        <nav aria-label={language === "pt" ? "Navegação principal" : "Main navigation"} className="portfolio-nav">
          <Link href="#sobre">{copy.profile}</Link>
          <Link href="#experiencia">{copy.experienceNav}</Link>
          <Link href="#competencias">{copy.skillsNav}</Link>
          <Link href="#formacao">{copy.educationNav}</Link>
          <Link href="#contato">{copy.contact}</Link>
        </nav>
        <div className="header-actions">
          <ThemeToggle language={language} />
          <CommandMenu language={language} onChangeLanguage={setLanguage} />
          <LanguageToggle language={language} onChange={setLanguage} />
        </div>
      </header>

      <section className="portfolio-hero" id="home">
        <div className="hero-inner">
          <div className="hero-copy">
            <p className="eyebrow"><span />{copy.hello}</p>
            <h1>{copy.titlePrefix}<br /><span>{copy.titleAccent}</span></h1>
            <p className="hero-name">{copy.heroRole}</p>
            <p className="hero-description">{copy.description}</p>
            <div className="hero-actions">
              <Link className="primary-link" href="#experiencia">{copy.primaryAction}<ArrowRight size={15} /></Link>
              <a className="secondary-link" href={`mailto:${SITE_INFO.email}`}>{copy.contactAction}</a>
            </div>
            <div className="hero-location"><MapPin size={14} strokeWidth={1.7} /><span>{copy.location}</span></div>
          </div>

          <div className="hero-visual">
            <div className="portrait-stage">
              <div className="portrait-orbit" aria-hidden="true" />
              <div className="portrait-frame">
                <Image className="portrait-image" src="/images/retrato-gustavo-gouveia-transparent.png" alt={copy.portraitAlt} width={768} height={1029} sizes="(max-width: 700px) 78vw, (max-width: 1000px) 42vw, 34vw" priority />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="profile-section content-section" id="sobre" data-reveal>
        <div className="section-index"><span>01</span><span>{copy.profileEyebrow}</span></div>
        <div className="profile-content">
          <h2 className="section-title profile-title">{copy.profileTitle}</h2>
          <div className="profile-text">
            <p>{copy.profileParagraphOne}</p>
            <p>{copy.profileParagraphTwo}</p>
            <ul className="focus-list">{copy.profileFocus.map((focus) => <li key={focus}>{focus}</li>)}</ul>
          </div>
        </div>
      </section>

      <ExperienceSection language={language} />
      <SkillsSection language={language} />
      <EducationSection language={language} />

      <section className="contact-section" id="contato" data-reveal>
        <div className="contact-heading">
          <p className="section-kicker">{copy.contactEyebrow}</p>
          <h2>{copy.contactTitle}</h2>
          <p>{copy.contactText}</p>
          <div className="contact-actions">
            <div className="cv-downloads">
              <a href="/cv/gustavo-gouveia-pt.pdf" download="Gustavo-Gouveia-CV-PT.pdf" title={copy.downloadCvPt}>
                {copy.downloadCvPt}
              </a>
              <a href="/cv/gustavo-gouveia-en.pdf" download="Gustavo-Gouveia-CV-EN.pdf" title={copy.downloadCvEn}>
                {copy.downloadCvEn}
              </a>
            </div>
          </div>
        </div>
        <div className="contact-details">
          <a aria-label={`${copy.email}: ${SITE_INFO.email}`} href={`mailto:${SITE_INFO.email}`} title={copy.email}><Mail size={17} /><span><small>{copy.email}</small>{SITE_INFO.email}</span><ArrowRight size={15} /></a>
          <a aria-label={`${copy.phone}: ${SITE_INFO.phone}`} href={SITE_INFO.whatsapp} rel="noreferrer" target="_blank" title={copy.phone}><Phone size={17} /><span><small>{copy.phone}</small>{SITE_INFO.phone}</span><ArrowRight size={15} /></a>
          <a aria-label={`${copy.linkedin}: gustavo-gouveia`} href={SITE_INFO.linkedin} rel="noreferrer" target="_blank" title={copy.linkedin}><Linkedin size={17} /><span><small>{copy.linkedin}</small>gustavo-gouveia</span><ArrowRight size={15} /></a>
          <a aria-label={`${copy.github}: Gugagouveia`} href={SITE_INFO.github} rel="noreferrer" target="_blank" title={copy.github}><Github size={17} /><span><small>{copy.github}</small>Gugagouveia</span><ArrowRight size={15} /></a>
        </div>
      </section>

      <Footer language={language} />
    </main>
  );
}

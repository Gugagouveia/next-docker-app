"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, Check, Copy, Github, Linkedin, Mail, Phone } from "lucide-react";
import { DESIGN_COPY } from "@/constants/design-copy";
import { SITE_INFO } from "@/constants/content";
import { COPY, type Language } from "@/constants/i18n";
export function ContactSection({ language }: { language: Language; }) {
  const d = DESIGN_COPY[language]; const copy = COPY[language]; const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(SITE_INFO.email); setCopyState("copied"); } catch { setCopyState("error"); }
    if (timer.current) clearTimeout(timer.current); timer.current = setTimeout(() => setCopyState("idle"), 4000);
  };
  return <section className="contact-section" id="contato" aria-labelledby="contact-title">
    <div className="contact-orbit" aria-hidden="true" />
    <div className="section contact-inner">
      <div className="section-label">
        <span>06 — {copy.contactEyebrow}</span>
        <span className="label-line" />
        <span>{d.sectionCaptions.contact}</span>
      </div>
      <div className="contact-top">
        <div>
          <p className="contact-intro">
            {d.contactNote}
          </p>
          <h2 id="contact-title" data-reveal="title">
            {d.contactLine}
            <br />
            <span>
              {d.contactAccent}
            </span>
          </h2>
        </div>
        <a className="contact-arrow" href={`mailto:${SITE_INFO.email}`} aria-label={d.emailAction}>
          <ArrowUpRight strokeWidth={1} />
        </a>
      </div>

      <div className="contact-email">
        <a href={`mailto:${SITE_INFO.email}`}>
          {SITE_INFO.email}
          <ArrowUpRight size={24} />
        </a>
        <button type="button" className={`copy-button ${copyState === "copied" ? "copied" : ""}`} onClick={copyEmail} aria-label={copyState === "copied" ? d.copied : d.copyEmail}>
          {copyState === "copied" ? <Check size={17} /> : <Copy size={17} />}
          <span>
            {copyState === "copied" ? d.copied : d.copyEmail}
          </span>
        </button>
      </div>
      <p className="copy-feedback" role="status">
        {copyState === "error" ? d.copyFailed : copyState === "copied" ? d.copied : ""}
      </p>

      <div className="contact-bottom">
        <div className="contact-socials">
          <a href={SITE_INFO.github} target="_blank" rel="noreferrer"><Github size={18} />GitHub<ArrowUpRight size={15} /></a>
          <a href={SITE_INFO.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} />LinkedIn<ArrowUpRight size={15} /></a>
          <a href={SITE_INFO.whatsapp} target="_blank" rel="noreferrer" aria-label={`${copy.phone}: ${SITE_INFO.phone}`}><Phone size={17} />WhatsApp<ArrowUpRight size={15} /></a>
          <a className="contact-mail-link" href={`mailto:${SITE_INFO.email}`} aria-label={copy.email}>
            <Mail size={18} />
          </a>
        </div>
        <div className="cv-downloads">
          <span className="eyebrow">
            {d.cvLabel}
          </span>
          <div>
            <a href="/cv/gustavo-gouveia-pt.pdf" download="Gustavo-Gouveia-CV-PT.pdf" title={copy.downloadCvPt} aria-label={`PT · ${copy.downloadCvPt}`}>PT <ArrowDown size={15} /></a>
            <a href="/cv/gustavo-gouveia-en.pdf" download="Gustavo-Gouveia-CV-EN.pdf" title={copy.downloadCvEn} aria-label={`EN · ${copy.downloadCvEn}`}>EN <ArrowDown size={15} /></a>
          </div>
        </div>
      </div>

    </div>
  </section>;
}

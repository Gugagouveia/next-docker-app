"use client";
import { useRef, useState, type KeyboardEvent } from "react";
import { ArrowDownRight, ArrowUpRight, ChevronDown, MapPin } from "lucide-react";
import { EXPERIENCES } from "@/constants/content";
import { COPY, type Language } from "@/constants/i18n";
import { DESIGN_COPY } from "@/constants/design-copy";

const TOOLS = [["React.js", "React Native", "Node.js", "TypeScript", "RabbitMQ", "PostgreSQL", "Prisma", "MongoDB", "Docker", "Jest", "CI/CD", "BPMN", "Scrum"], ["JavaScript", "Node.js", "APIs REST"]];
export const ExperienceSection = ({ language }: { language: Language; }) => {
  const [selected, setSelected] = useState(0); const [expanded, setExpanded] = useState(false);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const copy = COPY[language]; const d = DESIGN_COPY[language]; const experience = EXPERIENCES[selected];
  const select = (index: number) => { setSelected(index); setExpanded(false); };
  const tabKeys = (event: KeyboardEvent, index: number) => {
    if (!["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault(); const next = event.key === "Home" ? 0 : event.key === "End" ? 1 : (index + 1) % 2; select(next); tabs.current[next]?.focus();
  };
  return <section className="section experience-section" id="experiencia" aria-labelledby="experience-title">
    <div className="section-label">
      <span>02 — {copy.experienceEyebrow}</span>
      <span className="label-line" />
      <span>{d.sectionCaptions.experience}</span>
    </div>

    <div className="career-layout">
      <div className="career-aside">
        <h2 id="experience-title" data-reveal="title">
          {d.careerTitle}
        </h2>
        <p>
          {d.careerNote}
        </p>
        <ArrowDownRight className="career-arrow" size={70} strokeWidth={1} />
        <div className="career-tabs" role="tablist" aria-label={copy.experienceTitle} aria-orientation="vertical">
          {EXPERIENCES.map((item, index) => <button key={item.id} role="tab" id={`career-tab-${item.id}`} aria-selected={selected === index} aria-controls="career-panel" tabIndex={selected === index ? 0 : -1} className={selected === index ? "selected" : ""} ref={element => { tabs.current[index] = element; }} onClick={() => select(index)} onKeyDown={event => tabKeys(event, index)} type="button">
            <span className="timeline-dot" />
            <span className="mono">
              {index === 0 ? "2024 —" : "2023 — 24"}
            </span>
            <strong>
              {item.company}
            </strong>
            <ArrowUpRight size={18} />
          </button>)}
        </div>
      </div>

      <div className="career-panel" id="career-panel" role="tabpanel" aria-labelledby={`career-tab-${experience.id}`} tabIndex={0} data-reveal="rise">
        <div className="career-panel-content" key={experience.id}>
          <div className="career-panel-top">
            <span className="mono">{d.chapter} / 0{2 - selected}</span>
            {selected === 0 ? <span className="current-label">
              <i className="status-dot" />
              {d.current}
            </span> : <span className="mono">2023 — 2024</span>}
          </div>
          <h3>
            {experience.company}
            <span>↗</span>
          </h3>
          <p className="career-role">
            {copy.experienceRole[experience.role]}
          </p>
          <div className="career-meta">
            <span>
              {experience.period[language]}
            </span>
            <span>
              <MapPin size={12} />
              {experience.city}
            </span>
          </div>
          <p className="career-intro">
            {copy.experienceIntro[experience.id]}
          </p>
          <p className="eyebrow">
            {d.responsibilities}
          </p>

          <ol className="responsibility-list">
            {experience.responsibilities.slice(0, 2).map((responsibility, index) => <li key={responsibility.pt}>
              <span className="mono">0{index + 1}</span>
              <p>
                {responsibility[language]}
              </p>
            </li>)}
          </ol>
          <div className="career-extra" id="career-extra" hidden={!expanded}>
            <ol className="responsibility-list" start={3}>
              {experience.responsibilities.slice(2).map((responsibility, index) => <li key={responsibility.pt}>
                <span className="mono">0{index + 3}</span>
                <p>
                  {responsibility[language]}
                </p>
              </li>)}
            </ol>
          </div>
          <button className="expand-button" type="button" aria-expanded={expanded} aria-controls="career-extra" onClick={() => setExpanded(!expanded)}>
            {expanded ? d.showLess : d.showMore}
            <ChevronDown size={17} className={expanded ? "rotated" : ""} />
          </button>
          <div className="career-tools">
            {TOOLS[selected].map(technology => <span key={technology}>
              {technology === "APIs REST" && language === "en" ? "REST APIs" : technology}
            </span>)}
          </div>

        </div>
      </div>
    </div>

  </section>;
};

"use client";
import { useState } from "react";
import { ArrowDownRight, ArrowUpRight, Box, Braces, Code2, Database, Layers3 } from "lucide-react";
import { SKILLS } from "@/constants/content";
import { COPY, type Language } from "@/constants/i18n";
import { DESIGN_COPY, TECH_NOTES } from "@/constants/design-copy";

const GROUP_ICONS = [Braces, Layers3, Code2, Database, Box];
const MARKS: Record<string, string> = { TypeScript: "TS", JavaScript: "JS", Java: "Jv", "Node.js": "N", "React.js": "⚛", "React Native": "⚛", Express: "ex", "Spring Boot": "SB", "APIs REST": "{ }", PostgreSQL: "Pg", MongoDB: "M", Prisma: "△", RabbitMQ: "rmq", Docker: "▤", Git: "git", Jest: "J", "CI/CD": "∞", BPMN: "◇", Scrum: "↻" };
export const SkillsSection = ({ language }: { language: Language; }) => {
  const [group, setGroup] = useState(0); const [selected, setSelected] = useState("TypeScript");
  const copy = COPY[language]; const d = DESIGN_COPY[language]; const category = SKILLS[group];
  const technologies: readonly string[] = [...category.technologies, ...(category.id === "backend" ? ["APIs REST"] : [])];
  return <section className="section skills-section" id="competencias" aria-labelledby="skills-title">
    <div className="section-label">
      <span>03 — {copy.skillEyebrow}</span>
      <span className="label-line" />
      <span>{d.sectionCaptions.skills}</span>
    </div>
    <div className="section-heading" data-reveal="title">
      <h2 id="skills-title">
        {d.stackTitle}
      </h2>
      <p>
        {d.stackNote}
      </p>
    </div>

    <div className="stack-explorer" data-reveal="rise">
      <div className="stack-categories" role="group" aria-label={language === "pt" ? "Camadas de tecnologia" : "Technology layers"}>
        {SKILLS.map((skill, index) => {
          const Icon = GROUP_ICONS[index]; return <button type="button" key={skill.id} className={group === index ? "selected" : ""} aria-pressed={group === index} onClick={() => { setGroup(index); setSelected(SKILLS[index].technologies[0]); }}>
            <Icon size={18} />
            <span>
              {copy.skillGroups[skill.id]}
            </span>
            <ArrowUpRight size={15} />
          </button>;
        })}
        <span className="stack-category-note mono">{d.stackHint}</span>
      </div>

      <div className="stack-grid-wrap">
        <div className="stack-grid-header">
          <span className="mono">
            {d.stackContext}
          </span>
          <span className="mono">0{technologies.length}</span>
        </div>
        <div className="stack-tech-grid" key={category.id}>
          {technologies.map(technology => <button key={technology} type="button" aria-pressed={selected === technology} className={`tech-tile ${selected === technology ? "selected" : ""}`} onClick={() => setSelected(technology)}>
            <span className={`tech-mark mark-${technology.replace(/[^a-z]/gi, "").toLowerCase()}`}>
              {MARKS[technology]}
            </span>
            <span>
              {technology === "APIs REST" && language === "en" ? "REST APIs" : technology}
            </span>
            <ArrowUpRight size={13} />
          </button>)}
        </div>
      </div>

      <aside className="stack-inspector" aria-live="polite">
        <span className="eyebrow">
          {d.stackSelect}
        </span>
        <span className="inspector-symbol" aria-hidden="true">
          {MARKS[selected]}
        </span>
        <h3>
          {selected === "APIs REST" && language === "en" ? "REST APIs" : selected}
        </h3>
        <p>
          {TECH_NOTES[selected]?.[language]}
        </p>
        <div className="inspector-footer">
          <span className="mono">
            {copy.skillGroups[category.id]}
          </span>
          <ArrowDownRight size={23} />
        </div>
      </aside>

    </div>

  </section>;
};

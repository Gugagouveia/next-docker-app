import { ArrowUpRight, GraduationCap } from "lucide-react";
import { EDUCATION } from "@/constants/content";
import { COPY, type Language } from "@/constants/i18n";
import { DESIGN_COPY } from "@/constants/design-copy";
export const EducationSection = ({ language }: { language: Language; }) => {
  const copy = COPY[language]; const d = DESIGN_COPY[language];
  return <section className="section education-section" id="formacao" aria-labelledby="education-title">
    <div className="section-label">
      <span>05 — {copy.educationEyebrow}</span>
      <span className="label-line" />
      <span>{d.sectionCaptions.education}</span>
    </div>
    <div className="education-layout">
      <div className="education-heading">
        <GraduationCap size={34} strokeWidth={1.3} />
        <h2 id="education-title" data-reveal="title">
          {d.educationTitle}
        </h2>
        <p>
          {d.educationNote}
        </p>
      </div>
      <div className="education-list">
        {EDUCATION.map((education, index) => <article className="education-entry" key={education.id} data-reveal="rise">
          <div className="education-top">
            <span className="mono">0{index + 1} / {index === 0 ? "MBA" : "CST"}</span>
            <span className="education-status">
              <i />
              {copy.educationStatus[education.status]}
            </span>
          </div>
          <h3>
            {education.course[language]}
          </h3>
          <div className="education-bottom">
            <div>
              <p>
                {education.institution}
              </p>
              <span className="mono">
                {education.period[language]}
              </span>
            </div>
            <ArrowUpRight size={28} strokeWidth={1} />
          </div>
        </article>)}
      </div>
    </div>
  </section>;
};

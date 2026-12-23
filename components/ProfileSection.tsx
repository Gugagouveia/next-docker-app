import { ArrowDownRight, ArrowUpRight, Braces, Globe2, Layers3 } from "lucide-react";
import { COPY, type Language } from "@/constants/i18n";
import { DESIGN_COPY } from "@/constants/design-copy";

export function ProfileSection({ language }: { language: Language; }) {
  const copy = COPY[language]; const d = DESIGN_COPY[language];
  return <section className="section profile-section" id="sobre" aria-labelledby="profile-title">
    <div className="section-label">
      <span>01 — {copy.profileEyebrow}</span>
      <span className="label-line" />
      <span>{d.sectionCaptions.profile}</span>
    </div>
    <div className="section-heading" data-reveal="title">
      <h2 id="profile-title">
        {d.aboutTitle}
      </h2>
      <p>
        {d.aboutIntro}
      </p>
    </div>

    <div className="profile-bento">
      <article className="bento bento-profile" data-spotlight data-reveal="rise">
        <div className="tile-top">
          <Braces size={26} />
          <span className="mono">{d.aboutLabel}</span>
        </div>
        <h3>
          {d.philosophy}
        </h3>
        <p>
          {copy.profileParagraphOne}
        </p>
        <p>
          {copy.profileParagraphTwo}
        </p>
        <a href="#experiencia" className="text-link">
          {d.exploreCareer}
          <ArrowUpRight size={17} />
        </a>
        <div className="profile-brackets" aria-hidden="true">&#123; &#125;</div>
      </article>

      <article className="bento bento-location" data-reveal="scale">
        <div className="tile-top">
          <Globe2 size={20} />
          <span className="mono">
            {d.locationLabel}
          </span>
        </div>
        <div className="location-map" aria-hidden="true">
          <svg viewBox="0 0 440 180" fill="none">
            <defs>
              <pattern id="map-dots" width="8" height="8" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1.2" fill="currentColor" />
              </pattern>
            </defs>
            <path d="M34 40 75 15 128 26 153 55 127 79 114 106 82 82 63 62ZM121 106 158 100 184 123 166 159 142 176 132 144ZM205 39 246 20 284 32 308 21 362 45 404 80 369 103 333 86 305 112 275 87 249 103 229 77 212 72ZM235 85 274 90 285 125 265 151 243 134 232 111ZM347 129 376 119 405 143 386 165 354 158Z" fill="url(#map-dots)" />
            <path d="M159 118Q220 -5 336 64" stroke="currentColor" strokeDasharray="3 5" opacity=".5" />
            <circle cx="159" cy="118" r="5" fill="var(--accent)" />
            <circle className="map-pulse" cx="159" cy="118" r="12" stroke="var(--accent)" />
            <text x="177" y="132" fill="var(--accent)" fontSize="10" fontFamily="monospace">RECIFE</text>
          </svg>
        </div>
        <div className="location-bottom">
          <h3>Recife<span>↗</span></h3>
          <p>
            {d.locationNote}
          </p>
        </div>
      </article>

      <article className="bento bento-practice" data-spotlight data-reveal="rise">
        <div className="tile-top">
          <Layers3 size={22} />
          <span className="mono">
            {d.practice}
          </span>
        </div>
        <h3>
          {d.practiceTitle}
        </h3>
        <p>
          {d.practiceNote}
        </p>
        <div className="mini-pipeline" aria-hidden="true">
          <span>UI</span>
          <i />
          <span>API</span>
          <i />
          <span>{d.dataLabel}</span>
          <ArrowDownRight size={16} />
        </div>
      </article>

    </div>
    <div className="profile-footnote">
      <span className="mono">{d.profileMeta}</span>
      <a className="text-link" href="#formacao">
        {d.educationLink}
        <ArrowDownRight size={16} />
      </a>
    </div>

  </section>;
}

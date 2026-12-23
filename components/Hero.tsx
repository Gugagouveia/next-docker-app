import Image from "next/image";
import { ArrowDown, ArrowDownRight, ArrowUpRight, Github, Linkedin, MapPin } from "lucide-react";
import { COPY, type Language } from "@/constants/i18n";
import { DESIGN_COPY } from "@/constants/design-copy";
import { SITE_INFO } from "@/constants/content";

export function Hero({ language }: { language: Language; }) {
  const copy = COPY[language]; const d = DESIGN_COPY[language];
  return <section className="portfolio-hero in-view" id="home" aria-labelledby="hero-title">
    <div className="hero-grid" aria-hidden="true" />
    <div className="hero-ambient" aria-hidden="true" />

    <div className="hero-topline">
      <span>
        <i className="status-dot" />
        {d.role}
      </span>
      <span className="mono">
        {d.edition}
      </span>
    </div>

    <div className="hero-main">
      <div className="hero-copy">
        <p className="hero-greeting mono">
          <span>01 /</span>
          {language === "pt" ? "OLÁ, EU SOU" : "HELLO, I'M"}
        </p>

        <h1 id="hero-title">
          <span className="name-line">
            <span>Gustavo</span>
          </span>
          <span className="name-line accent">
            <span>Gouveia</span>
          </span>
        </h1>

        <div className="hero-statement">
          <span className="small-cross" aria-hidden="true">✳</span>
          <p>
            {d.heroLine}
            <br />
            <strong>
              {d.heroAccent}
            </strong>
          </p>
        </div>
        <p className="hero-description">
          {copy.description}
        </p>

        <div className="hero-actions">
          <a className="button button-primary magnetic" href="#experiencia">
            {d.explore}
            <ArrowDownRight size={19} />
          </a>
          <a className="text-link" href="#contato">
            {d.talk}
            <ArrowUpRight size={17} />
          </a>
        </div>

      </div>
      <div className="hero-visual">
        <div className="orbital-art" aria-hidden="true">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="orbit orbit-three" />
          <div className="orbital-axis axis-x" />
          <div className="orbital-axis axis-y" />
          <span className="orbit-point point-a" />
          <span className="orbit-point point-b" />
          <span className="orbital-coordinates mono">08°03′ S<br />34°52′ W</span>
          <span className="orbital-plus plus-one">+</span>
          <span className="orbital-plus plus-two">+</span>
        </div>

        <span className="portrait-label mono">&lt;{d.portraitLabel} /&gt;</span>
        <div className="portrait-frame">
            <Image className="portrait-image" src="/images/retrato-gustavo-gouveia.webp" alt={copy.portraitAlt} width={768} height={1029} sizes="(max-width: 600px) 88vw, (max-width: 1000px) 48vw, 560px" fetchPriority="high" priority unoptimized />
        </div>

        <div className="portrait-caption">
          <span className="caption-mark">↗</span>
          <div>
            <strong>Gustavo Gouveia</strong>
            <span>
              {language === "pt" ? "Código com propósito." : "Code with purpose."}
            </span>
          </div>
          <span className="mono">GG — 02</span>
        </div>
        <div className="floating-code mono"><span className="code-dot" />const mindset = <span>&quot;build&quot;</span>;</div>

      </div>
    </div>

    <div className="hero-bottom">
      <span className="hero-location">
        <MapPin size={13} />
        {d.heroLocation}
      </span>
      <a href="#sobre" className="scroll-cue">
        <span>
          {d.scroll}
        </span>
        <ArrowDown size={15} />
      </a>
      <div className="hero-social">
        <a href={SITE_INFO.github} target="_blank" rel="noreferrer" aria-label="GitHub">
          <Github size={18} />
        </a>
        <a href={SITE_INFO.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
          <Linkedin size={18} />
        </a>
      </div>
    </div>

    <div className="technology-ribbon">
      <span className="mono">
        {d.selected}
      </span>
      <div>
        <span>React</span>
        <i>✳</i>
        <span>Node.js</span>
        <i>✳</i>
        <span>TypeScript</span>
        <i>✳</i>
        <span>Java</span>
        <i>✳</i>
        <span>RabbitMQ</span>
      </div>
      <ArrowDownRight size={23} />
    </div>

  </section>;
}

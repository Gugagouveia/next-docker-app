"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowDownRight, ArrowRight, Braces, Check, Database, Layers3, Play, Radio, RotateCcw, Terminal } from "lucide-react";
import { DESIGN_COPY } from "@/constants/design-copy";
import type { Language } from "@/constants/i18n";

const ICONS = [Layers3, Braces, Radio, Database];
const TOOLS = ["React / React Native", "Node.js / Express", "RabbitMQ", "PostgreSQL / MongoDB"];
export default function ArchitectureLab({ language }: { language: Language; }) {
  const d = DESIGN_COPY[language]; const [mode, setMode] = useState<"direct" | "queue">("queue");
  const [selected, setSelected] = useState(0); const [step, setStep] = useState(-1); const [running, setRunning] = useState(false); const [log, setLog] = useState<number[]>([]);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null); const reduced = useRef(false);
  useEffect(() => { reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches; return () => { if (timer.current) clearTimeout(timer.current); }; }, []);
  const reset = () => { if (timer.current) clearTimeout(timer.current); setRunning(false); setStep(-1); setLog([]); setSelected(0); };
  const run = () => {
    if (running) return;
    setRunning(true); setLog([]); setStep(0); setSelected(0);
    const route = mode === "queue" ? [0, 1, 2, 3, 4] : [0, 1, 3, 4]; let index = 0;
    const advance = () => {
      const current = route[index]; setStep(current); setSelected(current === 4 ? 0 : current); setLog(previous => [...previous, current]); index += 1;
      if (index < route.length) timer.current = setTimeout(advance, reduced.current ? 100 : 750);
      else { setRunning(false); timer.current = null; }
    }; advance();
  };
  return <section className="lab-section" id="laboratorio" aria-labelledby="lab-title">
    <div className="section lab-inner">
      <div className="section-label">
        <span>04 — {d.labEyebrow}</span>
        <span className="label-line" />
        <span>{d.sectionCaptions.lab}</span>
      </div>
      <div className="section-heading" data-reveal="title">
        <h2 id="lab-title">
          {d.labTitle}
        </h2>
        <div>
          <p>
            {d.labIntro}
          </p>
          <span className="lab-small-note"><span className="status-dot" />{d.labNote}</span>
        </div>
      </div>

      <div className="lab-console" data-reveal="scale">
        <div className="lab-toolbar">
          <div className="console-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <span className="mono">connection-lab.ts</span>
          <span className={`lab-status ${running ? "running" : ""}`}>
            <i />
            {running ? d.labRunning : step === 4 ? d.labDone : d.labReady}
          </span>
        </div>

        <div className="lab-controls">
          <div className="segmented-control" role="group" aria-label={d.labMode}>
            <button type="button" aria-pressed={mode === "direct"} disabled={running} onClick={() => { reset(); setMode("direct"); }}>
              {d.labSync}
            </button>
            <button type="button" aria-pressed={mode === "queue"} disabled={running} onClick={() => { reset(); setMode("queue"); }}>
              {d.labAsync}
            </button>
          </div>
          <span className="mono lab-instruction">
            {d.labInspect}
            <ArrowDownRight size={15} />
          </span>
        </div>

        <div className={`architecture-graph mode-${mode} ${running ? "is-running" : ""}`} data-direct-label={`API → ${d.dataLabel}`} aria-label={language === "pt" ? "Diagrama interativo de arquitetura" : "Interactive architecture diagram"}>
          {ICONS.map((Icon, index) => <div className={`graph-stage stage-${index} ${mode === "direct" && index === 2 ? "bypassed" : ""}`} key={TOOLS[index]}>
            {index > 0 && <div className={`graph-connection ${step >= index ? "visited" : ""}`} aria-hidden="true">
              <span />
              <ArrowRight size={13} />
            </div>}
            <button type="button" className={`graph-node ${selected === index ? "selected" : ""} ${step === index && running ? "processing" : ""} ${log.includes(index) ? "visited" : ""}`} aria-pressed={selected === index} onClick={() => setSelected(index)}>
              <span className="node-index mono">0{index + 1}</span>
              <Icon size={30} strokeWidth={1.4} />
              <strong>
                {d.nodeLabels[index]}
              </strong>
              <span className="node-tool">
                {TOOLS[index]}
              </span>
              <span className="node-indicator">
                {log.includes(index) ? <Check size={11} /> : "+"}
              </span>
            </button>
          </div>)}
          <div className={`return-path ${step === 4 ? "completed" : ""}`} aria-hidden="true">
            <span />
            <span className="mono">{d.labResponse}</span>
            <span />
          </div>
        </div>

        <div className="lab-output">
          <div className="node-description" aria-live="polite">
            <span className="eyebrow">{d.labDetails} / 0{selected + 1}</span>
            <h3>
              {d.nodeLabels[selected]}
            </h3>
            <p>
              {d.nodeDetails[selected]}
            </p>
          </div>
          <div className="execution-trace">
            <div className="trace-heading">
              <Terminal size={14} />
              <span className="eyebrow">
                {d.labTrace}
              </span>
            </div>
            <div className="trace-lines" role="log" aria-live="polite" aria-relevant="additions">
              {log.length ? log.map((item, index) => <p key={`${mode}-${item}`}>
                <span className="mono">0{index + 1}</span>
                <Check size={12} />
                <span>
                  {d.trace[item]}
                </span>
              </p>) : <p className="trace-idle">
                <span>›</span>
                {d.labIdle}
                <i />
              </p>}
            </div>
          </div>
        </div>

        <div className="lab-bottom">
          <button type="button" className="button button-primary" disabled={running} onClick={run}>
            {running ? <Radio size={16} /> : <Play size={15} fill="currentColor" />}
            {running ? d.labRunning : step === 4 ? d.labAgain : d.labRun}
          </button>
          <button type="button" className="lab-reset" onClick={reset} aria-label={d.labReset}>
            <RotateCcw size={17} />
            <span>
              {d.labReset}
            </span>
          </button>
          <span className="lab-cycle-status" role="status">
            {step === 4 ? d.labResult : ""}
          </span>
        </div>

      </div>
      <p className="lab-disclaimer">
        <span>↳</span>
        {d.labDisclaimer}
      </p>

    </div>
  </section>;
}

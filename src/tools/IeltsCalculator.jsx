import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Headphones,
  BookOpen,
  PenTool,
  Mic,
  MessageCircle,
  ArrowRight,
  RotateCcw,
} from "lucide-react";
import {
  COUNTRIES_DATA,
  calculateOfficialIeltsBand,
  getIeltsProfile,
  rawListeningToBand,
  rawReadingAcademicToBand,
  rawReadingGeneralToBand,
} from "./toolsData";

const GAUGE_RADIUS = 72;
const GAUGE_CIRCUMFERENCE = 2 * Math.PI * GAUGE_RADIUS;

const IeltsCalculator = () => {
  const [moduleType, setModuleType] = useState("academic");
  const [inputMode, setInputMode] = useState("band");

  // Direct band state
  const [lBand, setLBand] = useState(7.0);
  const [rBand, setRBand] = useState(6.5);
  const [wBand, setWBand] = useState(6.0);
  const [sBand, setSBand] = useState(6.5);

  // Raw score state (0-40)
  const [lRaw, setLRaw] = useState(30);
  const [rRaw, setRRaw] = useState(27);

  const effectiveL = inputMode === "raw" ? rawListeningToBand(lRaw) : lBand;
  const effectiveR =
    inputMode === "raw"
      ? moduleType === "academic"
        ? rawReadingAcademicToBand(rRaw)
        : rawReadingGeneralToBand(rRaw)
      : rBand;

  const { average, overall } = useMemo(
    () => calculateOfficialIeltsBand(effectiveL, effectiveR, wBand, sBand),
    [effectiveL, effectiveR, wBand, sBand]
  );

  const profile = getIeltsProfile(overall);
  const lowestSkill = Math.min(effectiveL, effectiveR, wBand, sBand);
  const strokeOffset = GAUGE_CIRCUMFERENCE * (1 - overall / 9);

  const clampBand = (val) => Math.max(0, Math.min(9, Math.round(val * 2) / 2));
  const clampRaw = (val) => Math.max(0, Math.min(40, Math.round(val)));

  const handleReset = () => {
    setLBand(7.0);
    setRBand(6.5);
    setWBand(6.0);
    setSBand(6.5);
    setLRaw(30);
    setRRaw(27);
  };

  const whatsappText = encodeURIComponent(
    `Hi! My IELTS ${moduleType === "academic" ? "Academic" : "General"} estimate is Band ${overall.toFixed(1)} (${profile.cefr}):\n` +
      `• Listening: ${effectiveL.toFixed(1)}\n` +
      `• Reading: ${effectiveR.toFixed(1)}\n` +
      `• Writing: ${wBand.toFixed(1)}\n` +
      `• Speaking: ${sBand.toFixed(1)}\n\n` +
      `Can you guide me on suitable countries or coaching to improve my band score?`
  );

  const skills = [
    {
      key: "listening",
      label: "Listening",
      icon: Headphones,
      isRawSupported: true,
      band: effectiveL,
      raw: lRaw,
      setBand: setLBand,
      setRaw: setLRaw,
    },
    {
      key: "reading",
      label: "Reading",
      icon: BookOpen,
      isRawSupported: true,
      band: effectiveR,
      raw: rRaw,
      setBand: setRBand,
      setRaw: setRRaw,
    },
    {
      key: "writing",
      label: "Writing",
      icon: PenTool,
      isRawSupported: false,
      band: wBand,
      raw: 0,
      setBand: setWBand,
      setRaw: null,
    },
    {
      key: "speaking",
      label: "Speaking",
      icon: Mic,
      isRawSupported: false,
      band: sBand,
      raw: 0,
      setBand: setSBand,
      setRaw: null,
    },
  ];

  return (
    <div className="tl-card">
      <div className="tl-card-head">
        <div>
          <h2>Official IELTS Band Score Calculator</h2>
          <p>
            Uses the official rounding rule: <strong>.25</strong> rounds up to{" "}
            <strong>.5</strong>, and <strong>.75</strong> rounds up to the next
            whole band.
          </p>
        </div>

        <div className="ie-calc-controls">
          <div className="ie-toggle-group" role="group" aria-label="IELTS Module">
            <button
              type="button"
              className={`ie-toggle-btn ${moduleType === "academic" ? "is-active" : ""}`}
              onClick={() => setModuleType("academic")}
            >
              Academic
            </button>
            <button
              type="button"
              className={`ie-toggle-btn ${moduleType === "general" ? "is-active" : ""}`}
              onClick={() => setModuleType("general")}
            >
              General
            </button>
          </div>

          <div className="ie-toggle-group" role="group" aria-label="Input Mode">
            <button
              type="button"
              className={`ie-toggle-btn ${inputMode === "band" ? "is-active" : ""}`}
              onClick={() => setInputMode("band")}
            >
              Band (0–9)
            </button>
            <button
              type="button"
              className={`ie-toggle-btn ${inputMode === "raw" ? "is-active" : ""}`}
              onClick={() => setInputMode("raw")}
            >
              Raw (0–40)
            </button>
          </div>

          <button type="button" className="tl-btn-outline" onClick={handleReset} style={{ padding: "8px 14px" }}>
            <RotateCcw size={14} />
            <span>Reset</span>
          </button>
        </div>
      </div>

      <div className="ie-calc-grid">
        {/* Skill Sliders */}
        <div className="ie-skills-grid">
          {skills.map(({ key, label, icon: Icon, isRawSupported, band, raw, setBand, setRaw }) => {
            const useRaw = inputMode === "raw" && isRawSupported;
            return (
              <div className="ie-skill-box" key={key}>
                <div className="ie-skill-top">
                  <span className="ie-skill-title">
                    <Icon size={17} color="#0a3e97" strokeWidth={2.2} />
                    <span>{label}</span>
                  </span>
                  <span className="ie-skill-band">Band {band.toFixed(1)}</span>
                </div>

                {useRaw ? (
                  <>
                    <input
                      type="range"
                      min={0}
                      max={40}
                      step={1}
                      value={raw}
                      onChange={(e) => setRaw(clampRaw(Number(e.target.value)))}
                      className="tl-range"
                    />
                    <div className="ie-stepper-row">
                      <button
                        type="button"
                        className="ie-step-btn"
                        onClick={() => setRaw(clampRaw(raw - 1))}
                        aria-label={`Decrease ${label} raw score`}
                      >
                        −
                      </button>
                      <span className="ie-raw-note">
                        <strong>{raw} / 40</strong> correct answers
                      </span>
                      <button
                        type="button"
                        className="ie-step-btn"
                        onClick={() => setRaw(clampRaw(raw + 1))}
                        aria-label={`Increase ${label} raw score`}
                      >
                        +
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <input
                      type="range"
                      min={0}
                      max={9}
                      step={0.5}
                      value={band}
                      onChange={(e) => setBand(clampBand(Number(e.target.value)))}
                      className="tl-range"
                    />
                    <div className="ie-stepper-row">
                      <button
                        type="button"
                        className="ie-step-btn"
                        onClick={() => setBand(clampBand(band - 0.5))}
                        aria-label={`Decrease ${label} band`}
                      >
                        −
                      </button>
                      <span className="ie-raw-note">
                        {isRawSupported ? "Band score (0–9)" : "Assessed by examiner"}
                      </span>
                      <button
                        type="button"
                        className="ie-step-btn"
                        onClick={() => setBand(clampBand(band + 0.5))}
                        aria-label={`Increase ${label} band`}
                      >
                        +
                      </button>
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>

        {/* Live Gauge Result */}
        <div className="ie-gauge-card">
          <div className="ie-gauge-svg-wrap">
            <svg width="170" height="170" viewBox="0 0 170 170">
              <circle
                cx="85"
                cy="85"
                r={GAUGE_RADIUS}
                fill="none"
                stroke="rgba(255,255,255,0.16)"
                strokeWidth="12"
              />
              <circle
                cx="85"
                cy="85"
                r={GAUGE_RADIUS}
                fill="none"
                stroke="#ff8a1f"
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray={GAUGE_CIRCUMFERENCE}
                strokeDashoffset={strokeOffset}
                transform="rotate(-90 85 85)"
                style={{ transition: "stroke-dashoffset 0.35s ease" }}
              />
            </svg>
            <div className="ie-gauge-center">
              <span className="ie-gauge-score">{overall.toFixed(1)}</span>
              <span className="ie-gauge-sub">Overall Band</span>
            </div>
          </div>

          <div className="ie-cefr-pill">
            <span>CEFR {profile.cefr}</span>
            <span>•</span>
            <span>{profile.label}</span>
          </div>

          <p className="ie-round-note">
            Raw average: <strong>{average.toFixed(2)}</strong> → rounded to{" "}
            <strong>{overall.toFixed(1)}</strong>
            <br />
            Lowest section: <strong>{lowestSkill.toFixed(1)}</strong>
          </p>

          <div className="ie-gauge-actions">
            <a
              href={`https://wa.me/919642018657?text=${whatsappText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="tl-btn-whatsapp"
            >
              <MessageCircle size={16} />
              <span>Get Free Study Plan</span>
            </a>
            <Link to="/services/ielts-coaching" className="tl-btn-primary">
              <span>Explore IELTS Coaching</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>

      {/* Country Readiness Matrix */}
      <div className="ie-readiness">
        <h3>Common University Band Readiness</h3>
        <div className="ie-readiness-grid">
          {COUNTRIES_DATA.map((c) => {
            const metOverall = overall >= c.ieltsOverall;
            const metEach = lowestSkill >= c.ieltsEach;
            let statusLabel = "Needs Prep";
            let statusCls = "is-low";

            if (metOverall && metEach) {
              statusLabel = "Ready";
              statusCls = "is-met";
            } else if (overall >= c.ieltsOverall - 0.5) {
              statusLabel = "Almost There";
              statusCls = "is-close";
            }

            return (
              <div className="ie-ready-item" key={c.id}>
                <div>
                  <strong>{c.name}</strong>
                  <small>
                    Typical: {c.ieltsOverall} overall (min {c.ieltsEach} each)
                  </small>
                </div>
                <span className={`ie-ready-status ${statusCls}`}>{statusLabel}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default IeltsCalculator;

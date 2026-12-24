import { useEffect, useRef, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  FileCheck2,
  GraduationCap,
  MessageCircle,
  Plane,
  RotateCcw,
  ShieldCheck,
  Stamp,
  Tv2,
} from "lucide-react";
import {
  PROCESS_STAGES,
  TV_COUNTRIES,
  WHATSAPP_PROCESS_URL,
} from "./sceneData";
import ProcessProgress from "./ProcessProgress";
import "./Process3D.css";

gsap.registerPlugin(ScrollTrigger);

const StageVisualOverlay = ({ stage, tvIndex, setTvIndex, isActive }) => {
  if (stage.overlayType === "brand-exterior") {
    return (
      <div className="p3x-overlay-strip p3x-exterior-brand">
        <img
          src="/logo.png"
          alt="It's Time To Fly Overseas"
          className="p3x-brand-logo-wide"
        />
        <span className="p3x-overlay-pill is-orange">
          Macherla Head Office • Open Now
        </span>
      </div>
    );
  }

  if (stage.overlayType === "brand-lobby") {
    return (
      <div className="p3x-lobby-crest">
        <img
          src="/favicon.png"
          alt="It's Time To Fly Overseas Emblem"
          className="p3x-crest-img"
        />
        <div>
          <strong>It’s Time To Fly Overseas</strong>
          <span>Reception &amp; Student Lounge</span>
        </div>
      </div>
    );
  }

  if (stage.overlayType === "tv-carousel") {
    const country = TV_COUNTRIES[tvIndex] || TV_COUNTRIES[0];
    return (
      <div className="p3x-tv-widget">
        <div className="p3x-tv-topbar">
          <span className="p3x-tv-live">
            <Tv2 size={13} />
            LIVE UNIVERSITY DECK
          </span>
          <div className="p3x-tv-tabs" role="tablist" aria-label="Countries">
            {TV_COUNTRIES.map((c, idx) => (
              <button
                key={c.code}
                type="button"
                role="tab"
                aria-selected={idx === tvIndex}
                className={`p3x-tv-tab ${idx === tvIndex ? "is-active" : ""}`}
                onClick={() => setTvIndex(idx)}
              >
                {c.code}
              </button>
            ))}
          </div>
        </div>

        <div className="p3x-tv-screen">
          <img
            src={country.image}
            alt={`${country.name} universities`}
            className="p3x-tv-img"
          />
          <div className="p3x-tv-screen-scrim" />
          <div className="p3x-tv-info">
            <span className="p3x-tv-tag">{country.tag}</span>
            <h4>{country.name}</h4>
            <p>{country.programs}</p>
            <div className="p3x-tv-metrics">
              <span>{country.stayBack}</span>
              <span>{country.scholarship}</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (stage.overlayType === "exam-badges") {
    return (
      <div className="p3x-floating-row">
        {stage.highlights.map((exam) => (
          <span key={exam} className="p3x-exam-chip">
            {exam}
          </span>
        ))}
      </div>
    );
  }

  if (stage.overlayType === "doc-checklist") {
    return (
      <div className="p3x-doc-stack">
        {stage.docs.map((doc, idx) => (
          <div
            key={doc}
            className={`p3x-doc-item ${isActive ? "is-checked" : ""}`}
            style={{ transitionDelay: `${idx * 90}ms` }}
          >
            <FileCheck2 size={14} />
            <span>{doc}</span>
            <CheckCircle2 size={14} className="p3x-doc-tick" />
          </div>
        ))}
      </div>
    );
  }

  if (stage.overlayType === "offer-letter") {
    return (
      <div className="p3x-offer-badge">
        <GraduationCap size={20} className="p3x-offer-icon" />
        <div>
          <strong>Admission Offer Confirmed</strong>
          <span>Merit Scholarship &amp; Fee Breakdown Included</span>
        </div>
      </div>
    );
  }

  if (stage.overlayType === "loan-strip") {
    return (
      <div className="p3x-offer-badge is-blue">
        <ShieldCheck size={20} className="p3x-offer-icon" />
        <div>
          <strong>Bank Sanction Support</strong>
          <span>Collateral &amp; Non-Collateral Options Compared</span>
        </div>
      </div>
    );
  }

  if (stage.overlayType === "visa-steps") {
    return (
      <div className="p3x-floating-row">
        {["Passport Verified", "Funds Audited", "Biometrics Ready"].map(
          (item) => (
            <span key={item} className="p3x-step-chip">
              <CheckCircle2 size={13} />
              {item}
            </span>
          )
        )}
      </div>
    );
  }

  if (stage.overlayType === "visa-stamp") {
    return (
      <div
        className={`p3x-visa-stamp-overlay ${isActive ? "is-stamped" : ""}`}
        aria-label="Visa Approved"
      >
        <div className="p3x-visa-stamp-ring">
          <Stamp size={18} />
          <strong>VISA APPROVED</strong>
          <span>STUDENT CLEARANCE ✓</span>
        </div>
      </div>
    );
  }

  if (stage.overlayType === "boarding-pass") {
    return (
      <div className="p3x-boarding-pass">
        <img
          src="/logo.png"
          alt="It's Time To Fly Overseas"
          className="p3x-bp-logo"
        />
        <div className="p3x-bp-route">
          <span>
            <strong>IND</strong>
            <small>Departure</small>
          </span>
          <Plane size={15} className="p3x-bp-plane" />
          <span>
            <strong>GLOBAL</strong>
            <small>Campus</small>
          </span>
        </div>
        <span className="p3x-bp-status">BOARDING</span>
      </div>
    );
  }

  if (stage.overlayType === "flight-route") {
    return (
      <div className="p3x-route-overlay" aria-hidden="true">
        <svg viewBox="0 0 420 110" className="p3x-route-svg">
          <path
            d="M 28 84 Q 210 4 392 48"
            fill="none"
            stroke="rgba(255,255,255,0.28)"
            strokeWidth="2.5"
            strokeDasharray="6 6"
          />
          <path
            d="M 28 84 Q 210 4 392 48"
            fill="none"
            stroke="#ff8a1f"
            strokeWidth="3"
            className={`p3x-route-draw ${isActive ? "is-active" : ""}`}
          />
          <circle cx="28" cy="84" r="6" fill="#ff8a1f" />
          <circle cx="392" cy="48" r="6" fill="#38bdf8" />
        </svg>
        <div className="p3x-route-labels">
          <span>INDIA • ORIGIN</span>
          <span>INTERNATIONAL DESTINATION</span>
        </div>
      </div>
    );
  }

  if (stage.overlayType === "final-cta") {
    return (
      <div className="p3x-final-card-overlay">
        <img
          src="/logo.png"
          alt="It's Time To Fly Overseas"
          className="p3x-final-logo"
        />
        <span>Your Dreams → International Success</span>
      </div>
    );
  }

  return null;
};

export default function ProcessExperience() {
  const wrapperRef = useRef(null);
  const triggerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [tvIndex, setTvIndex] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [isSimpleMode, setIsSimpleMode] = useState(false);

  // Respect mobile viewport or prefers-reduced-motion with a crisp vertical story layout
  useEffect(() => {
    const mqWidth = window.matchMedia("(max-width: 960px)");
    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setIsSimpleMode(mqWidth.matches || mqMotion.matches);
    };
    update();
    mqWidth.addEventListener("change", update);
    mqMotion.addEventListener("change", update);
    return () => {
      mqWidth.removeEventListener("change", update);
      mqMotion.removeEventListener("change", update);
    };
  }, []);

  // Gentle auto-cycle on Scene 04's interactive LED University TV
  useEffect(() => {
    const timer = setInterval(() => {
      setTvIndex((prev) => (prev + 1) % TV_COUNTRIES.length);
    }, 3600);
    return () => clearInterval(timer);
  }, []);

  // GSAP ScrollTrigger driving continuous stage transitions on desktop
  useEffect(() => {
    if (isSimpleMode || !wrapperRef.current) return;

    const ctx = gsap.context(() => {
      triggerRef.current = ScrollTrigger.create({
        trigger: wrapperRef.current,
        start: "top top+=82",
        end: "bottom bottom",
        scrub: 0.55,
        onUpdate: (self) => {
          const p = self.progress;
          setScrollProgress(p);
          const idx = Math.min(
            PROCESS_STAGES.length - 1,
            Math.max(0, Math.floor(p * PROCESS_STAGES.length))
          );
          setActiveIndex(idx);
        },
      });
    }, wrapperRef);

    return () => {
      triggerRef.current = null;
      ctx.revert();
    };
  }, [isSimpleMode]);

  const jumpToStage = useCallback(
    (idx) => {
      const clamped = Math.max(0, Math.min(PROCESS_STAGES.length - 1, idx));
      if (isSimpleMode) {
        const el = document.getElementById(`p3x-card-${clamped}`);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
        setActiveIndex(clamped);
        return;
      }

      if (!wrapperRef.current) return;
      const rect = wrapperRef.current.getBoundingClientRect();
      const scrollTop = window.scrollY + rect.top - 82;
      const scrollable = wrapperRef.current.offsetHeight - window.innerHeight + 82;
      const targetProgress =
        clamped === PROCESS_STAGES.length - 1
          ? 0.995
          : (clamped + 0.45) / PROCESS_STAGES.length;
      window.scrollTo({
        top: scrollTop + Math.max(0, scrollable) * targetProgress,
        behavior: "smooth",
      });
    },
    [isSimpleMode]
  );

  const handleMouseMove = (e) => {
    if (isSimpleMode) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-ny * 7.5).toFixed(2)),
      ry: Number((nx * 9.5).toFixed(2)),
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  const activeStage = PROCESS_STAGES[activeIndex] || PROCESS_STAGES[0];
  const stageFraction = Math.min(
    1,
    Math.max(0, scrollProgress * PROCESS_STAGES.length - activeIndex)
  );

  // Mobile / Reduced-motion crisp photorealistic vertical story view
  if (isSimpleMode) {
    return (
      <section className="p3x-mobile-page" aria-label="Overseas education journey">
        <header className="p3x-mobile-hero">
          <img
            src="/logo.png"
            alt="It's Time To Fly Overseas"
            className="p3x-mobile-logo"
          />
          <span className="p3x-eyebrow">13-Step Visual Journey</span>
          <h1>From Macherla to Your Dream University</h1>
          <p>
            Scroll through every real step of our overseas education consultancy
            process — from your first office visit to arriving safely on campus.
          </p>
        </header>

        <div className="p3x-mobile-list">
          {PROCESS_STAGES.map((stage, idx) => (
            <article
              key={stage.key}
              id={`p3x-card-${idx}`}
              className="p3x-mobile-card"
            >
              <div className="p3x-mobile-media">
                <img
                  src={stage.image}
                  alt={stage.imageAlt}
                  loading={idx < 2 ? "eager" : "lazy"}
                />
                <span
                  className="p3x-mobile-step-num"
                  style={{ background: stage.color }}
                >
                  {stage.num}
                </span>
                {stage.overlayType === "visa-stamp" && (
                  <div className="p3x-visa-stamp-overlay is-stamped is-compact">
                    <div className="p3x-visa-stamp-ring">
                      <Stamp size={14} />
                      <strong>VISA APPROVED</strong>
                    </div>
                  </div>
                )}
              </div>

              <div className="p3x-mobile-body">
                <span className="p3x-eyebrow" style={{ color: stage.color }}>
                  {stage.eyebrow}
                </span>
                <h2>{stage.title}</h2>
                <p>{stage.subtitle}</p>

                {stage.overlayType === "tv-carousel" && (
                  <div className="p3x-mobile-tv-wrap">
                    <StageVisualOverlay
                      stage={stage}
                      tvIndex={tvIndex}
                      setTvIndex={setTvIndex}
                      isActive
                    />
                  </div>
                )}

                <div className="p3x-chips">
                  {stage.highlights.map((h) => (
                    <span key={h} className="p3x-chip">
                      {h}
                    </span>
                  ))}
                </div>

                {stage.isFinal && (
                  <div className="p3x-cta-row">
                    <Link to="/contact" className="p3x-btn-primary">
                      Free Counselling <ArrowRight size={16} />
                    </Link>
                    <a
                      href={WHATSAPP_PROCESS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p3x-btn-whatsapp"
                    >
                      <MessageCircle size={16} /> WhatsApp
                    </a>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    );
  }

  return (
    <div
      ref={wrapperRef}
      className="p3x-scroll-track"
      style={{ height: `${PROCESS_STAGES.length * 102}vh` }}
    >
      <div
        className="p3x-sticky-stage"
        onMouseMove={handleMouseMove}
        onMouseLeave={resetTilt}
      >
        {/* Full-bleed Photorealistic Background Stack with Ken Burns Parallax */}
        <div className="p3x-bg-stack" aria-hidden="true">
          {PROCESS_STAGES.map((stage, idx) => {
            const isCurrent = idx === activeIndex;
            const scale = isCurrent ? 1.04 + stageFraction * 0.08 : 1.12;
            const shiftY = isCurrent ? (stageFraction - 0.5) * -18 : 0;
            return (
              <div
                key={stage.key}
                className={`p3x-bg-layer ${isCurrent ? "is-active" : ""}`}
                style={{
                  transform: `scale(${scale.toFixed(3)}) translate3d(0, ${shiftY.toFixed(1)}px, 0)`,
                }}
              >
                <img
                  src={stage.image}
                  alt=""
                  loading={idx <= 2 ? "eager" : "lazy"}
                />
              </div>
            );
          })}
          <div className="p3x-bg-scrim" />
          <div
            className="p3x-bg-aura"
            style={{
              background: `radial-gradient(circle at 72% 45%, ${activeStage.color}38 0%, transparent 56%)`,
            }}
          />
        </div>

        {/* Top-Right Compact Utility Controls */}
        <div className="p3x-top-bar">
          <div className="p3x-top-brand">
            <img src="/favicon.png" alt="" className="p3x-top-crest" />
            <span>3D Photorealistic Journey</span>
          </div>
          <div className="p3x-top-actions">
            <button
              type="button"
              className="p3x-mini-btn"
              onClick={() => jumpToStage(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous stage"
            >
              <ChevronLeft size={15} />
            </button>
            <button
              type="button"
              className="p3x-mini-btn"
              onClick={() => jumpToStage(activeIndex + 1)}
              disabled={activeIndex === PROCESS_STAGES.length - 1}
              aria-label="Next stage"
            >
              <ChevronRight size={15} />
            </button>
            {activeIndex > 0 && (
              <button
                type="button"
                className="p3x-mini-btn is-text"
                onClick={() => jumpToStage(0)}
              >
                <RotateCcw size={13} />
                Restart
              </button>
            )}
          </div>
        </div>

        {/* Main 3D Perspective Stage */}
        <div className="p3x-stage-grid">
          {/* Left Narrative Glass Panel */}
          <div
            key={`text-${activeStage.key}`}
            className="p3x-narrative-card"
            style={{ "--stage-color": activeStage.color }}
          >
            <span className="p3x-stage-eyebrow">{activeStage.eyebrow}</span>
            <h1 className="p3x-stage-title">{activeStage.title}</h1>
            <p className="p3x-stage-subtitle">{activeStage.subtitle}</p>

            <div className="p3x-chips">
              {activeStage.highlights.map((chip) => (
                <span key={chip} className="p3x-chip">
                  {chip}
                </span>
              ))}
            </div>

            {activeStage.isFinal ? (
              <div className="p3x-cta-row">
                <Link to="/contact" className="p3x-btn-primary">
                  Start Your Journey Today <ArrowRight size={17} />
                </Link>
                <a
                  href={WHATSAPP_PROCESS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p3x-btn-whatsapp"
                >
                  <MessageCircle size={17} /> WhatsApp Us
                </a>
              </div>
            ) : (
              <div className="p3x-nav-hint">
                <button
                  type="button"
                  className="p3x-next-link"
                  onClick={() => jumpToStage(activeIndex + 1)}
                >
                  Next: {PROCESS_STAGES[activeIndex + 1]?.shortLabel}
                  <ArrowRight size={15} />
                </button>
              </div>
            )}
          </div>

          {/* Right 3D Floating Cinema Showcase Card */}
          <div className="p3x-cinema-perspective">
            <div
              className="p3x-cinema-frame"
              style={{
                transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(0)`,
                "--stage-color": activeStage.color,
              }}
            >
              <div className="p3x-cinema-viewport">
                {PROCESS_STAGES.map((stage, idx) => (
                  <img
                    key={`card-${stage.key}`}
                    src={stage.image}
                    alt={stage.imageAlt}
                    loading={idx <= 2 ? "eager" : "lazy"}
                    className={`p3x-cinema-photo ${
                      idx === activeIndex ? "is-active" : ""
                    }`}
                  />
                ))}

                <div className="p3x-cinema-gloss" aria-hidden="true" />
                <div className="p3x-cinema-vignette" aria-hidden="true" />

                {/* Corner Stage Counter */}
                <div className="p3x-cinema-badge">
                  <span style={{ background: activeStage.color }} />
                  {activeStage.num} • {activeStage.shortLabel}
                </div>

                {/* Live Photorealistic Scene Overlay */}
                <div className="p3x-cinema-overlay-slot">
                  <StageVisualOverlay
                    stage={activeStage}
                    tvIndex={tvIndex}
                    setTvIndex={setTvIndex}
                    isActive
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* First-Scene Scroll Prompt */}
        {activeIndex === 0 && (
          <div className="p3x-scroll-cue" aria-hidden="true">
            <span>Scroll to enter our office</span>
            <ChevronDown size={16} />
          </div>
        )}

        {/* Persistent Flight-Route Progress HUD */}
        <ProcessProgress
          activeIndex={activeIndex}
          scrollProgress={scrollProgress}
          onJump={jumpToStage}
        />
      </div>
    </div>
  );
}

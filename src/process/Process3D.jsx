import { Component, Suspense, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Canvas, useFrame } from "@react-three/fiber";
import { Stars, Environment } from "@react-three/drei";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as THREE from "three";
import {
  ArrowRight,
  ChevronDown,
  MessageCircle,
  PlaneTakeoff,
  RotateCcw,
} from "lucide-react";
import { JOURNEY_SCENES } from "./processData";
import {
  SceneIndia,
  SceneCounselling,
  SceneUniversities,
  SceneLoan,
  SceneExams,
  SceneApplication,
  SceneOfferLetter,
  SceneVisaDocs,
  SceneVisaApproved,
  SceneAirport,
  SceneFlight,
  SceneLanding,
  SceneCampus,
} from "./models/EnvironmentProps";
import "../processStyle/Process3D.css";

gsap.registerPlugin(ScrollTrigger);

/* React ErrorBoundary + WebGL fallback so crashes never happen */
class CanvasErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

/* Smooth cinematic camera rig lerping to active scene target */
const CameraRig = ({ targetPos, targetLook }) => {
  const desiredPos = useRef(new THREE.Vector3(...targetPos));
  const desiredLook = useRef(new THREE.Vector3(...targetLook));
  const currentLook = useRef(new THREE.Vector3(...targetLook));

  useEffect(() => {
    desiredPos.current.set(...targetPos);
    desiredLook.current.set(...targetLook);
  }, [targetPos, targetLook]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    // Gentle cinematic handheld drift
    const driftX = Math.sin(t * 0.45) * 0.16;
    const driftY = Math.cos(t * 0.35) * 0.08;
    const cam = state.camera;

    cam.position.x = THREE.MathUtils.lerp(cam.position.x, desiredPos.current.x + driftX, dt * 3.2);
    cam.position.y = THREE.MathUtils.lerp(cam.position.y, desiredPos.current.y + driftY, dt * 3.2);
    cam.position.z = THREE.MathUtils.lerp(cam.position.z, desiredPos.current.z, dt * 3.2);

    currentLook.current.lerp(desiredLook.current, dt * 3.5);
    cam.lookAt(currentLook.current);
  });

  return null;
};

/* Maps scene index 0..12 to its 3D stage */
const ActiveScene3D = ({ sceneKey }) => {
  switch (sceneKey) {
    case "india":
      return <SceneIndia />;
    case "counselling":
      return <SceneCounselling />;
    case "universities":
      return <SceneUniversities />;
    case "loan":
      return <SceneLoan />;
    case "exams":
      return <SceneExams />;
    case "application":
      return <SceneApplication />;
    case "offer":
      return <SceneOfferLetter />;
    case "visadocs":
      return <SceneVisaDocs />;
    case "visaapproved":
      return <SceneVisaApproved />;
    case "airport":
      return <SceneAirport />;
    case "flight":
      return <SceneFlight />;
    case "landing":
      return <SceneLanding />;
    case "campus":
    default:
      return <SceneCampus />;
  }
};

/* Lightweight fallback if WebGL is unavailable on older mobile devices */
const StaticFallbackStage = ({ scene }) => (
  <div className="p3d-fallback-stage" style={{ "--p3d-accent": scene.color }}>
    <div className="p3d-fallback-orb">
      <PlaneTakeoff size={40} strokeWidth={2} />
      <span>{scene.num} / 13</span>
    </div>
    <h3>{scene.title}</h3>
    <p>{scene.tag}</p>
  </div>
);

const Process3D = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [webglOk, setWebglOk] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  const trackRef = useRef(null);
  const stepRefs = useRef([]);

  const activeScene = JOURNEY_SCENES[activeIndex];

  useEffect(() => {
    const checkEnv = () => {
      setIsMobile(window.innerWidth < 768);
      try {
        const canvas = document.createElement("canvas");
        const gl =
          canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
        if (!gl) setWebglOk(false);
      } catch {
        setWebglOk(false);
      }
    };
    checkEnv();
    window.addEventListener("resize", checkEnv);
    return () => window.removeEventListener("resize", checkEnv);
  }, []);

  // GSAP ScrollTrigger driving active 3D scene & progress indicator
  useEffect(() => {
    if (!trackRef.current) return undefined;

    const ctx = gsap.context(() => {
      // Overall journey progress bar
      ScrollTrigger.create({
        trigger: trackRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => setScrollProgress(self.progress),
      });

      // Individual scene triggers
      stepRefs.current.forEach((el, idx) => {
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: "top 58%",
          end: "bottom 42%",
          onEnter: () => setActiveIndex(idx),
          onEnterBack: () => setActiveIndex(idx),
        });

        // Subtle GSAP reveal animation for each text panel
        const card = el.querySelector(".p3d-step-card");
        if (card) {
          gsap.fromTo(
            card,
            { opacity: 0.25, y: 36 },
            {
              opacity: 1,
              y: 0,
              duration: 0.65,
              ease: "power2.out",
              scrollTrigger: {
                trigger: el,
                start: "top 75%",
                end: "top 40%",
                scrub: true,
              },
            }
          );
        }
      });
    }, trackRef);

    return () => ctx.revert();
  }, []);

  const jumpToScene = (idx) => {
    const el = stepRefs.current[idx];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    setActiveIndex(idx);
  };

  return (
    <div className="p3d-root" style={{ "--p3d-accent": activeScene.color }}>
      {/* Intro Banner */}
      <section className="p3d-intro">
        <div className="p3d-intro-inner">
          <span className="p3d-kicker">
            <PlaneTakeoff size={14} strokeWidth={2.3} />
            <span>Interactive 3D Cinematic Experience</span>
          </span>
          <h1 className="p3d-intro-title">
            Your Complete <span>13-Stage</span> Overseas Journey
          </h1>
          <p className="p3d-intro-sub">
            Scroll down to fly through every milestone in 3D—from standing in
            India with your passport to getting <strong>VISA APPROVED</strong>,
            boarding the flight, and landing at your dream university campus.
          </p>
          <button
            type="button"
            className="p3d-scroll-cta"
            onClick={() => jumpToScene(0)}
          >
            <span>Begin the 3D Journey</span>
            <ChevronDown size={18} />
          </button>
        </div>
      </section>

      {/* Main Scroll-Driven 3D Journey Track */}
      <section className="p3d-track" ref={trackRef}>
        {/* Sticky 3D Viewport (Left / Full background on mobile) */}
        <div className="p3d-sticky-viewport">
          <div className="p3d-canvas-shell">
            {webglOk ? (
              <CanvasErrorBoundary fallback={<StaticFallbackStage scene={activeScene} />}>
                <Canvas
                  shadows={!isMobile}
                  dpr={isMobile ? [1, 1.25] : [1, 2]}
                  camera={{ position: [0, 1.8, 7.6], fov: 44 }}
                  gl={{ antialias: true, powerPreference: "high-performance" }}
                >
                  <color attach="background" args={["#061a3b"]} />
                  <fog attach="fog" args={["#061a3b", 12, 26]} />

                  {/* Cinematic lighting */}
                  <ambientLight intensity={0.62} />
                  <directionalLight
                    position={[6, 9, 6]}
                    intensity={1.55}
                    castShadow={!isMobile}
                    shadow-mapSize={[1024, 1024]}
                  />
                  <pointLight position={[-6, 3, -4]} intensity={0.85} color="#38bdf8" />
                  <pointLight position={[5, 2, 4]} intensity={0.65} color="#fb923c" />
                  <Stars
                    radius={32}
                    depth={20}
                    count={isMobile ? 450 : 1200}
                    factor={2.6}
                    saturation={0.2}
                    fade
                    speed={0.6}
                  />
                  <Suspense fallback={null}>
                    <Environment preset="city" environmentIntensity={0.45} />
                    <CameraRig
                      targetPos={activeScene.cameraPos}
                      targetLook={activeScene.cameraTarget}
                    />
                    <ActiveScene3D sceneKey={activeScene.key} />
                  </Suspense>
                </Canvas>
              </CanvasErrorBoundary>
            ) : (
              <StaticFallbackStage scene={activeScene} />
            )}

            {/* Floating Stage HUD */}
            <div className="p3d-hud-top">
              <span className="p3d-hud-pill">
                <span className="p3d-hud-dot" />
                Scene {activeScene.num} / 13
              </span>
              <span className="p3d-hud-tag">{activeScene.tag}</span>
            </div>

            {/* Bottom Progress Track with tiny plane */}
            <div className="p3d-hud-progress">
              <div className="p3d-hud-bar">
                <div
                  className="p3d-hud-fill"
                  style={{ width: `${Math.max(4, scrollProgress * 100)}%` }}
                />
                <span
                  className="p3d-hud-plane"
                  style={{ left: `${Math.max(4, Math.min(98, scrollProgress * 100))}%` }}
                  aria-hidden="true"
                >
                  <PlaneTakeoff size={13} strokeWidth={2.5} />
                </span>
              </div>
              <div className="p3d-hud-label">
                <span>India</span>
                <strong>{activeScene.shortTitle}</strong>
                <span>Dream Campus</span>
              </div>
            </div>
          </div>

          {/* Quick Jump Dot Rail */}
          <nav className="p3d-dot-rail" aria-label="Jump to journey scene">
            {JOURNEY_SCENES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                className={`p3d-rail-dot ${idx === activeIndex ? "is-active" : ""} ${
                  idx < activeIndex ? "is-done" : ""
                }`}
                onClick={() => jumpToScene(idx)}
                title={`${s.num} — ${s.title}`}
                aria-label={`Go to scene ${s.num}: ${s.title}`}
              >
                <span>{s.num}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Scrolling Story Panels (drive GSAP ScrollTrigger) */}
        <div className="p3d-steps-column">
          {JOURNEY_SCENES.map((scene, idx) => (
            <article
              key={scene.id}
              ref={(el) => {
                stepRefs.current[idx] = el;
              }}
              className={`p3d-step-slot ${idx === activeIndex ? "is-active" : ""}`}
            >
              <div
                className="p3d-step-card"
                style={{ "--card-accent": scene.color }}
              >
                <div className="p3d-step-meta">
                  <span className="p3d-step-num">Scene {scene.num}</span>
                  <span className="p3d-step-tag">{scene.tag}</span>
                </div>
                <h2>{scene.title}</h2>
                <p>{scene.description}</p>
                <div className="p3d-step-actions">
                  {scene.ctaLabel && scene.ctaTo && (
                    <Link to={scene.ctaTo} className="p3d-step-link">
                      <span>{scene.ctaLabel}</span>
                      <ArrowRight size={15} />
                    </Link>
                  )}
                  {idx < JOURNEY_SCENES.length - 1 && (
                    <button
                      type="button"
                      className="p3d-step-next"
                      onClick={() => jumpToScene(idx + 1)}
                    >
                      <span>Next Scene</span>
                      <ChevronDown size={15} />
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Final Cinematic CTA */}
      <section className="p3d-final-cta">
        <div className="p3d-final-card">
          <span className="p3d-final-kicker">Scene 13 Complete • Ready for Takeoff</span>
          <h2>Start Your Overseas Journey Today</h2>
          <p>
            From your first zero-fee counselling session in Macherla to stepping
            onto your dream campus abroad—we guide you through every milestone.
          </p>
          <div className="p3d-final-actions">
            <Link to="/contact" className="p3d-btn-orange">
              <span>Start Your Overseas Journey Today</span>
              <ArrowRight size={17} strokeWidth={2.3} />
            </Link>
            <a
              href="https://wa.me/919642018657?text=Hi%2C%20I%20watched%20the%203D%20overseas%20journey%20and%20want%20to%20start%20my%20process!"
              target="_blank"
              rel="noopener noreferrer"
              className="p3d-btn-wa"
            >
              <MessageCircle size={17} />
              <span>WhatsApp Advisor</span>
            </a>
            <button
              type="button"
              className="p3d-btn-replay"
              onClick={() => jumpToScene(0)}
            >
              <RotateCcw size={15} />
              <span>Replay Journey</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Process3D;

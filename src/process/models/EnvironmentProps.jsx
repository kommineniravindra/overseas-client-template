import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import StudentModel from "./StudentModel";
import AirplaneModel from "./AirplaneModel";
import GlobeModel from "./GlobeModel";

function makeLabelTexture(title, subtitle, bg = "#ffffff", color = "#07224d", accent = "#f46d0a") {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext("2d");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 256);
  ctx.strokeStyle = accent;
  ctx.lineWidth = 14;
  ctx.strokeRect(10, 10, 492, 236);
  ctx.fillStyle = color;
  ctx.font = "800 54px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(title, 256, 118);
  if (subtitle) {
    ctx.fillStyle = accent;
    ctx.font = "700 32px sans-serif";
    ctx.fillText(subtitle, 256, 178);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/* Shared clean stage floor */
const StageFloor = ({ color = "#0f274e" }) => (
  <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
    <circleGeometry args={[12, 48]} />
    <meshStandardMaterial color={color} roughness={0.78} metalness={0.18} />
  </mesh>
);

/* Scene 1: Student standing in India beside glowing 3D Globe */
export const SceneIndia = () => (
  <group>
    <StageFloor color="#0c264f" />
    <GlobeModel radius={1.65} position={[1.35, 1.85, -0.8]} showArcs={false} showLabels />
    <StudentModel
      position={[-1.4, 0, 0.7]}
      rotation={[0, 0.45, 0]}
      scale={1.08}
      withBackpack
      withPassport
      pose="wave"
    />
    <Sparkles count={40} scale={[8, 4, 5]} size={2.2} speed={0.4} color="#ffd88a" />
  </group>
);

/* Scene 2: Modern Counselling Office */
export const SceneCounselling = () => (
  <group>
    <StageFloor color="#142d57" />
    {/* Modern back wall */}
    <mesh position={[0, 2.1, -2.1]} receiveShadow>
      <boxGeometry args={[9.5, 4.2, 0.2]} />
      <meshStandardMaterial color="#e2e8f0" roughness={0.85} />
    </mesh>
    <mesh position={[0, 3.05, -1.96]}>
      <boxGeometry args={[4.4, 0.65, 0.08]} />
      <meshStandardMaterial color="#07224d" />
    </mesh>
    <Html position={[0, 3.05, -1.85]} center distanceFactor={9}>
      <div className="p3d-wall-sign">IT&rsquo;S TIME TO FLY OVERSEAS</div>
    </Html>
    {/* Sleek desk */}
    <mesh position={[0, 0.88, 0]} castShadow receiveShadow>
      <boxGeometry args={[3.4, 0.12, 1.25]} />
      <meshStandardMaterial color="#f8fafc" roughness={0.35} />
    </mesh>
    <mesh position={[-1.45, 0.44, 0]}>
      <boxGeometry args={[0.16, 0.88, 1.05]} />
      <meshStandardMaterial color="#0a3e97" />
    </mesh>
    <mesh position={[1.45, 0.44, 0]}>
      <boxGeometry args={[0.16, 0.88, 1.05]} />
      <meshStandardMaterial color="#0a3e97" />
    </mesh>
    {/* Laptop on desk */}
    <group position={[0.15, 0.96, 0]}>
      <mesh>
        <boxGeometry args={[0.68, 0.04, 0.48]} />
        <meshStandardMaterial color="#334155" />
      </mesh>
      <mesh position={[0, 0.25, -0.22]} rotation={[-0.25, 0, 0]}>
        <boxGeometry args={[0.68, 0.48, 0.04]} />
        <meshStandardMaterial color="#0f172a" emissive="#38bdf8" emissiveIntensity={0.45} />
      </mesh>
    </group>
    {/* Advisor & Student */}
    <StudentModel position={[-0.95, 0, -0.95]} rotation={[0, 0.2, 0]} shirtColor="#f46d0a" withBackpack={false} pose="idle" />
    <StudentModel position={[1.05, 0, 0.9]} rotation={[0, -2.6, 0]} withBackpack withPassport pose="idle" />
  </group>
);

/* Scene 3: University Selection — Rotating Globe with 6 highlighted destinations */
export const SceneUniversities = () => (
  <group>
    <GlobeModel radius={2.25} position={[0, 0.35, 0]} showArcs showLabels activeFlightTarget="usa" />
    {/* Stylized university mini buildings orbiting softly */}
    {[-3.2, 3.2].map((bx, i) => (
      <group key={bx} position={[bx, -0.8 + i * 0.4, -0.8]}>
        <mesh castShadow>
          <boxGeometry args={[1.1, 0.9, 0.75]} />
          <meshStandardMaterial color="#f1f5f9" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0.65, 0]}>
          <coneGeometry args={[0.78, 0.52, 4]} />
          <meshStandardMaterial color="#0a3e97" />
        </mesh>
      </group>
    ))}
    <Sparkles count={45} scale={[9, 6, 6]} size={2} color="#93c5fd" />
  </group>
);

/* Scene 4: Education Loan Assistance (Bank + Financial Docs + Approval) */
export const SceneLoan = () => {
  const badgeTex = useMemo(() => makeLabelTexture("LOAN", "APPROVED ✓", "#ecfdf5", "#065f46", "#16a34a"), []);
  return (
    <group>
      <StageFloor color="#0d2b57" />
      {/* Stylized 3D Bank Building */}
      <group position={[0, 0, -1.3]}>
        <mesh position={[0, 0.2, 0]} receiveShadow>
          <boxGeometry args={[4.4, 0.4, 2.2]} />
          <meshStandardMaterial color="#cbd5e1" />
        </mesh>
        <mesh position={[0, 1.5, -0.25]} castShadow>
          <boxGeometry args={[3.9, 2.2, 1.4]} />
          <meshStandardMaterial color="#e2e8f0" roughness={0.7} />
        </mesh>
        {[-1.5, -0.5, 0.5, 1.5].map((cx) => (
          <mesh key={cx} position={[cx, 1.45, 0.65]} castShadow>
            <cylinderGeometry args={[0.14, 0.16, 2.15, 16]} />
            <meshStandardMaterial color="#f8fafc" roughness={0.4} />
          </mesh>
        ))}
        {/* Roof pediment */}
        <mesh position={[0, 2.88, 0.05]} rotation={[0, Math.PI / 4, 0]}>
          <coneGeometry args={[3.05, 0.95, 4]} />
          <meshStandardMaterial color="#0a3e97" />
        </mesh>
      </group>
      {/* Floating Loan Approved Card */}
      <mesh position={[1.55, 1.85, 0.65]} rotation={[0, -0.25, 0]} castShadow>
        <boxGeometry args={[1.65, 0.88, 0.08]} />
        <meshStandardMaterial map={badgeTex} />
      </mesh>
      <StudentModel position={[-1.4, 0, 0.85]} rotation={[0, 0.5, 0]} withBackpack pose="wave" />
    </group>
  );
};

/* Scene 5: Entrance Exams (IELTS, PTE, TOEFL, GRE, GMAT floating plaques) */
export const SceneExams = () => {
  const exams = [
    { label: "IELTS", color: "#f46d0a", pos: [-2.4, 2.15, -0.5] },
    { label: "PTE", color: "#2563eb", pos: [-1.1, 2.75, -1.0] },
    { label: "TOEFL", color: "#0d9488", pos: [0.3, 2.95, -0.8] },
    { label: "GRE", color: "#7c3aed", pos: [1.6, 2.6, -1.0] },
    { label: "GMAT", color: "#e11d48", pos: [2.5, 1.95, -0.4] },
  ];
  return (
    <group>
      <StageFloor color="#10294d" />
      {/* Exam desk */}
      <mesh position={[0, 0.86, 0.2]} castShadow>
        <boxGeometry args={[2.2, 0.1, 1.0]} />
        <meshStandardMaterial color="#f59e0b" roughness={0.55} />
      </mesh>
      <mesh position={[0, 1.25, -0.05]}>
        <boxGeometry args={[0.92, 0.58, 0.06]} />
        <meshStandardMaterial color="#0f172a" emissive="#60a5fa" emissiveIntensity={0.5} />
      </mesh>
      <StudentModel position={[0, 0, 1.15]} rotation={[0, Math.PI, 0]} withBackpack={false} pose="idle" />
      {exams.map((ex) => (
        <Html key={ex.label} position={ex.pos} center distanceFactor={8}>
          <div className="p3d-exam-chip" style={{ background: ex.color }}>
            {ex.label}
          </div>
        </Html>
      ))}
    </group>
  );
};

/* Scene 6: University Application & Document Upload */
export const SceneApplication = () => {
  const beamRef = useRef();
  useFrame((state) => {
    if (beamRef.current) {
      beamRef.current.position.y = 1.2 + ((state.clock.elapsedTime * 1.1) % 2.1);
    }
  });
  return (
    <group>
      <StageFloor color="#0c264f" />
      {/* Floating layered form cards */}
      {[-1.3, 0, 1.3].map((x, i) => (
        <mesh key={x} position={[x, 1.45 + i * 0.18, -0.6 + i * 0.2]} rotation={[0, -x * 0.15, 0]} castShadow>
          <boxGeometry args={[1.1, 1.45, 0.07]} />
          <meshStandardMaterial color={i === 1 ? "#ffffff" : "#dbeafe"} roughness={0.35} />
        </mesh>
      ))}
      {/* Glowing upload packet */}
      <mesh ref={beamRef} position={[0, 1.5, 0.25]}>
        <octahedronGeometry args={[0.24, 0]} />
        <meshStandardMaterial color="#14b8a6" emissive="#2dd4bf" emissiveIntensity={1.6} />
      </mesh>
      <StudentModel position={[-2.15, 0, 0.9]} rotation={[0, 0.65, 0]} withBackpack pose="idle" />
      <Sparkles count={35} scale={[6, 4, 4]} size={2.2} color="#5eead4" />
    </group>
  );
};

/* Scene 7: Admission Confirmation / Offer Letter Celebration */
export const SceneOfferLetter = () => {
  const letterRef = useRef();
  const offerTex = useMemo(
    () => makeLabelTexture("OFFER LETTER", "ADMITTED ★", "#fffbeb", "#07224d", "#f59e0b"),
    []
  );
  useFrame((state) => {
    if (letterRef.current) {
      letterRef.current.position.y = 1.85 + Math.sin(state.clock.elapsedTime * 2.2) * 0.14;
      letterRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.9) * 0.16;
    }
  });
  return (
    <group>
      <StageFloor color="#0c264f" />
      <group ref={letterRef} position={[0.4, 1.85, 0]}>
        <mesh castShadow>
          <boxGeometry args={[2.7, 1.55, 0.08]} />
          <meshStandardMaterial map={offerTex} roughness={0.3} />
        </mesh>
      </group>
      <StudentModel position={[-1.7, 0, 0.7]} rotation={[0, 0.45, 0]} withBackpack pose="celebrate" />
      <Sparkles count={75} scale={[7, 5, 5]} size={3.2} speed={0.8} color="#fde047" />
    </group>
  );
};

/* Scene 8: Visa Documentation & Embassy File */
export const SceneVisaDocs = () => {
  const ringRef = useRef();
  useFrame((state) => {
    if (ringRef.current) ringRef.current.rotation.z = state.clock.elapsedTime * 0.8;
  });
  return (
    <group>
      <StageFloor color="#112954" />
      {/* Embassy Counter */}
      <mesh position={[0, 0.7, -0.4]} castShadow>
        <boxGeometry args={[4.2, 1.4, 0.9]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.5} />
      </mesh>
      <mesh position={[0, 1.9, -0.4]}>
        <boxGeometry args={[4.0, 1.0, 0.08]} />
        <meshStandardMaterial color="#93c5fd" transparent opacity={0.38} roughness={0.1} />
      </mesh>
      {/* Verified Document Folders */}
      {[-0.9, 0, 0.9].map((x, idx) => (
        <mesh key={x} position={[x, 1.48, -0.25]} castShadow>
          <boxGeometry args={[0.58, 0.08 + idx * 0.03, 0.42]} />
          <meshStandardMaterial color={["#0a3e97", "#f46d0a", "#16a34a"][idx]} />
        </mesh>
      ))}
      <mesh ref={ringRef} position={[0, 2.05, 0.35]}>
        <torusGeometry args={[0.75, 0.04, 12, 32]} />
        <meshStandardMaterial color="#818cf8" emissive="#6366f1" emissiveIntensity={1.2} />
      </mesh>
      <StudentModel position={[-1.4, 0, 1.15]} rotation={[0, 0.25, 0]} withBackpack withPassport pose="idle" />
    </group>
  );
};

/* Scene 9: DRAMATIC 3D OPENING PASSPORT + GREEN VISA APPROVED STAMP */
export const SceneVisaApproved = () => {
  const coverRef = useRef();
  const stampRef = useRef();
  const waveRef = useRef();

  const visaTex = useMemo(
    () => makeLabelTexture("VISA", "APPROVED ✓", "#f0fdf4", "#15803d", "#16a34a"),
    []
  );

  useFrame((state) => {
    const cycle = state.clock.elapsedTime % 4.5;
    // Open passport hinge
    if (coverRef.current) {
      const openProgress = Math.min(1, cycle / 1.1);
      coverRef.current.rotation.y = -Math.PI * 0.92 * openProgress;
    }
    // Stamp slam animation
    if (stampRef.current) {
      if (cycle < 1.2) {
        stampRef.current.position.y = 2.6;
        stampRef.current.visible = false;
      } else if (cycle < 1.65) {
        stampRef.current.visible = true;
        const p = (cycle - 1.2) / 0.45;
        stampRef.current.position.y = 2.6 - p * 2.18;
      } else if (cycle < 2.2) {
        stampRef.current.visible = true;
        const p = (cycle - 1.65) / 0.55;
        stampRef.current.position.y = 0.42 + p * 0.95;
      } else {
        stampRef.current.visible = false;
      }
    }
    // Shockwave ring on impact
    if (waveRef.current) {
      if (cycle > 1.6 && cycle < 2.9) {
        const p = (cycle - 1.6) / 1.3;
        waveRef.current.visible = true;
        waveRef.current.scale.setScalar(0.5 + p * 2.2);
        waveRef.current.material.opacity = 0.85 * (1 - p);
      } else {
        waveRef.current.visible = false;
      }
    }
  });

  return (
    <group>
      <StageFloor color="#063322" />
      <group position={[0, 0.35, 0]} rotation={[0.22, -0.18, 0]}>
        {/* Right Passport Base Page (Green Visa Stamp) */}
        <mesh position={[0.92, 0, 0]} receiveShadow castShadow>
          <boxGeometry args={[1.82, 0.14, 2.55]} />
          <meshStandardMaterial map={visaTex} roughness={0.35} />
        </mesh>
        {/* Left Hinged Navy Indian Passport Cover */}
        <group ref={coverRef} position={[0, 0.02, 0]}>
          <mesh position={[0.92, 0.05, 0]} castShadow>
            <boxGeometry args={[1.82, 0.12, 2.55]} />
            <meshStandardMaterial color="#0b2e73" roughness={0.35} metalness={0.3} />
          </mesh>
        </group>
        {/* 3D Rubber Stamp */}
        <group ref={stampRef} position={[0.95, 1.4, 0.1]}>
          <mesh castShadow>
            <boxGeometry args={[1.05, 0.24, 0.62]} />
            <meshStandardMaterial color="#16a34a" roughness={0.3} />
          </mesh>
          <mesh position={[0, 0.38, 0]} castShadow>
            <cylinderGeometry args={[0.14, 0.22, 0.56, 16]} />
            <meshStandardMaterial color="#f46d0a" roughness={0.4} />
          </mesh>
          <mesh position={[0, 0.72, 0]}>
            <sphereGeometry args={[0.2, 16, 16]} />
            <meshStandardMaterial color="#07224d" />
          </mesh>
        </group>
        {/* Impact shockwave */}
        <mesh ref={waveRef} position={[0.92, 0.12, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.75, 0.92, 32]} />
          <meshBasicMaterial color="#4ade80" transparent opacity={0.8} side={THREE.DoubleSide} />
        </mesh>
      </group>
      <Sparkles count={70} scale={[6, 4.5, 5]} size={2.8} color="#4ade80" />
    </group>
  );
};

/* Scene 10: Airport Drop-off & Terminal */
export const SceneAirport = () => {
  const carRef = useRef();
  useFrame((state) => {
    if (carRef.current) {
      carRef.current.position.x = -3.8 + Math.min(2.1, (state.clock.elapsedTime % 6) * 0.7);
    }
  });
  return (
    <group>
      <StageFloor color="#1f2937" />
      {/* Terminal Building */}
      <mesh position={[0.4, 1.55, -2.1]} castShadow>
        <boxGeometry args={[7.4, 2.8, 1.6]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.45} />
      </mesh>
      <mesh position={[0.4, 2.65, -1.2]}>
        <boxGeometry args={[7.8, 0.48, 0.25]} />
        <meshStandardMaterial color="#07224d" />
      </mesh>
      <Html position={[0.4, 2.65, -1.0]} center distanceFactor={10}>
        <div className="p3d-wall-sign is-airport">✈ INTERNATIONAL DEPARTURES</div>
      </Html>
      {/* Taxi / Drop-off Car */}
      <group ref={carRef} position={[-2.2, 0.36, 0.9]}>
        <mesh castShadow>
          <boxGeometry args={[2.0, 0.56, 1.0]} />
          <meshStandardMaterial color="#f46d0a" roughness={0.35} metalness={0.3} />
        </mesh>
        <mesh position={[-0.1, 0.48, 0]}>
          <boxGeometry args={[1.15, 0.44, 0.92]} />
          <meshStandardMaterial color="#bae6fd" roughness={0.15} metalness={0.5} />
        </mesh>
      </group>
      {/* Student with luggage */}
      <StudentModel position={[1.45, 0, 0.55]} rotation={[0, -0.35, 0]} withBackpack withSuitcase pose="walk" />
    </group>
  );
};

/* Scene 11: HERO MOMENT — Airplane Taking Off Through Clouds Over Ocean */
export const SceneFlight = () => {
  const jetRef = useRef();
  const cloudsRef = useRef();

  const cloudData = useMemo(
    () => [
      [-4, 0.8, -3, 1.2],
      [-1.5, -0.6, -2.4, 1.0],
      [2.2, 0.4, -3.5, 1.4],
      [4.5, -0.4, -2.0, 1.1],
      [-3, -0.9, 1.8, 0.9],
      [1.8, -1.1, 2.2, 1.1],
    ],
    []
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (jetRef.current) {
      jetRef.current.position.y = 0.65 + Math.sin(t * 1.4) * 0.16;
      jetRef.current.rotation.z = 0.12 + Math.sin(t * 1.1) * 0.03;
      jetRef.current.rotation.x = Math.sin(t * 0.9) * 0.05;
    }
    if (cloudsRef.current) {
      cloudsRef.current.position.x = -((t * 1.6) % 9) + 3.5;
    }
  });

  return (
    <group>
      {/* Shimmering Ocean below */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.2, 0]}>
        <planeGeometry args={[28, 22]} />
        <meshStandardMaterial color="#0b468c" roughness={0.28} metalness={0.55} />
      </mesh>
      {/* Drifting 3D Clouds */}
      <group ref={cloudsRef}>
        {cloudData.map(([x, y, z, s], i) => (
          <group key={i} position={[x, y, z]} scale={s}>
            <mesh>
              <sphereGeometry args={[0.72, 16, 16]} />
              <meshStandardMaterial color="#ffffff" roughness={0.95} />
            </mesh>
            <mesh position={[0.55, -0.1, 0]}>
              <sphereGeometry args={[0.55, 14, 14]} />
              <meshStandardMaterial color="#f1f5f9" roughness={0.95} />
            </mesh>
            <mesh position={[-0.55, -0.12, 0]}>
              <sphereGeometry args={[0.52, 14, 14]} />
              <meshStandardMaterial color="#e2e8f0" roughness={0.95} />
            </mesh>
          </group>
        ))}
      </group>
      {/* Hero Airplane following camera */}
      <group ref={jetRef}>
        <AirplaneModel scale={1.25} rotation={[0, -0.15, 0.08]} />
      </group>
      <Sparkles count={40} scale={[12, 6, 8]} size={1.8} color="#fde68a" />
    </group>
  );
};

/* Scene 12: Smooth Landing at Destination Airport */
export const SceneLanding = () => {
  const jetRef = useRef();
  useFrame((state) => {
    const p = (state.clock.elapsedTime % 4.6) / 4.6;
    if (jetRef.current) {
      jetRef.current.position.x = -3.8 + p * 6.2;
      jetRef.current.position.y = 2.0 - Math.min(1, p * 1.45) * 1.5;
      jetRef.current.rotation.z = -0.18 + Math.min(1, p * 1.45) * 0.18;
    }
  });
  return (
    <group>
      {/* Runway */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[14, 3.2]} />
        <meshStandardMaterial color="#1e293b" roughness={0.85} />
      </mesh>
      {/* Runway lights */}
      {[-5, -3.5, -2, -0.5, 1, 2.5, 4, 5.5].map((lx, i) => (
        <group key={lx}>
          <mesh position={[lx, 0.06, 1.35]}>
            <sphereGeometry args={[0.08, 10, 10]} />
            <meshBasicMaterial color={i % 2 === 0 ? "#38bdf8" : "#f46d0a"} />
          </mesh>
          <mesh position={[lx, 0.06, -1.35]}>
            <sphereGeometry args={[0.08, 10, 10]} />
            <meshBasicMaterial color={i % 2 === 0 ? "#38bdf8" : "#f46d0a"} />
          </mesh>
        </group>
      ))}
      <group ref={jetRef}>
        <AirplaneModel scale={0.95} />
      </group>
      <StudentModel position={[3.3, 0, 2.1]} rotation={[0, -0.6, 0]} withBackpack withSuitcase pose="wave" />
    </group>
  );
};

/* Scene 13: Dream University Campus Celebration */
export const SceneCampus = () => {
  const capRef = useRef();
  useFrame((state) => {
    if (capRef.current) {
      capRef.current.position.y = 3.2 + Math.sin(state.clock.elapsedTime * 2) * 0.16;
      capRef.current.rotation.y = state.clock.elapsedTime * 0.8;
    }
  });
  return (
    <group>
      <StageFloor color="#14532d" />
      {/* Grand Classical University Building */}
      <group position={[0, 0, -2.0]}>
        <mesh position={[0, 1.4, 0]} castShadow receiveShadow>
          <boxGeometry args={[6.4, 2.8, 2.0]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.6} />
        </mesh>
        <mesh position={[0, 3.15, 0]} rotation={[0, 0, 0]}>
          <sphereGeometry args={[1.15, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#0a3e97" roughness={0.3} metalness={0.4} />
        </mesh>
        {[-2.2, -1.1, 0, 1.1, 2.2].map((cx) => (
          <mesh key={cx} position={[cx, 1.35, 1.1]} castShadow>
            <cylinderGeometry args={[0.14, 0.16, 2.6, 14]} />
            <meshStandardMaterial color="#e2e8f0" />
          </mesh>
        ))}
      </group>
      {/* Floating Graduation Cap */}
      <group ref={capRef} position={[0, 3.2, 0.3]}>
        <mesh rotation={[0, Math.PI / 4, 0]}>
          <boxGeometry args={[0.85, 0.08, 0.85]} />
          <meshStandardMaterial color="#07224d" />
        </mesh>
        <mesh position={[0, -0.15, 0]}>
          <cylinderGeometry args={[0.26, 0.32, 0.28, 16]} />
          <meshStandardMaterial color="#f46d0a" />
        </mesh>
      </group>
      {/* Main Indian Student & International Friends */}
      <StudentModel position={[0, 0, 0.85]} scale={1.06} withBackpack withSuitcase pose="celebrate" />
      <StudentModel position={[-1.65, 0, 1.1]} rotation={[0, 0.45, 0]} shirtColor="#e11d48" skinColor="#f1c29b" withBackpack={false} pose="wave" />
      <StudentModel position={[1.65, 0, 1.1]} rotation={[0, -0.45, 0]} shirtColor="#0d9488" skinColor="#8d5524" withBackpack={false} pose="celebrate" />
      <Sparkles count={70} scale={[8, 5, 6]} size={2.8} color="#fde047" />
    </group>
  );
};

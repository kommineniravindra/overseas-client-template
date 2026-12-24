import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import { ZONE_Z } from "./sceneData";
import { createScreenTexture, createWoodTexture } from "./textures";
import PersonFigure from "./PersonFigure";

const DOC_LABELS = ["SOP", "CV", "LOR", "PASSPORT", "TRANSCRIPT"];

/* Scenes 6 (Application Upload) & 7 (Admission Confirmation & Offer Letter) */
const ApplicationScene = () => {
  const docRefs = useRef([]);
  const woodTex = useMemo(() => createWoodTexture(), []);

  const appTex = useMemo(
    () =>
      createScreenTexture(
        "APPLICATION PORTAL",
        ["Transcripts ✓  Passport ✓", "SOP & Resume Uploaded ✓", "LORs Verified ✓", "Status: SUBMITTED"],
        "UPLOADING",
        "#0d9488"
      ),
    []
  );

  const offerTex = useMemo(
    () =>
      createScreenTexture(
        "OFFER LETTER",
        ["Congratulations! Conditional Admit", "Merit Scholarship Eligible", "Tuition Deposit Details Ready", "Next Step: Visa & Funding"],
        "ADMITTED ★",
        "#f59e0b",
        "#0b2a58"
      ),
    []
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    docRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const p = (t * 0.45 + idx * 0.2) % 1;
      mesh.position.x = -2.2 + p * 2.2;
      mesh.position.y = 1.2 + Math.sin(p * Math.PI) * 1.1;
      mesh.position.z = 0.6 - p * 0.8;
      mesh.rotation.y = p * Math.PI * 0.6;
    });
  });

  return (
    <group>
      {/* ZONE 6: University Application & Animated Document Upload */}
      <group position={[0, 0, ZONE_Z.application]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[12, 9]} />
          <meshStandardMaterial color="#0d2847" roughness={0.78} />
        </mesh>
        <mesh position={[0, 0.8, 0]} castShadow receiveShadow>
          <boxGeometry args={[4.4, 0.12, 1.4]} />
          <meshStandardMaterial map={woodTex} roughness={0.45} />
        </mesh>
        {/* Portal Display Screen */}
        <mesh position={[0.4, 1.9, -0.3]}>
          <boxGeometry args={[3.1, 1.75, 0.1]} />
          <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.22} />
        </mesh>
        <mesh position={[0.4, 1.9, -0.23]}>
          <planeGeometry args={[2.9, 1.6]} />
          <meshStandardMaterial map={appTex} emissiveMap={appTex} emissive="#ffffff" emissiveIntensity={0.42} />
        </mesh>

        {/* Animated Documents Flying Into Portal */}
        {DOC_LABELS.map((label, idx) => (
          <mesh
            key={label}
            ref={(el) => {
              docRefs.current[idx] = el;
            }}
            castShadow
          >
            <boxGeometry args={[0.36, 0.48, 0.03]} />
            <meshStandardMaterial color={idx % 2 === 0 ? "#ffffff" : "#99f6e4"} roughness={0.35} />
          </mesh>
        ))}

        <PersonFigure position={[-1.9, 0, 1.0]} rotation={[0, 0.6, 0]} withBackpack gesture="idle" />
      </group>

      {/* ZONE 7: Admission Offer Letter & Scholarship Celebration */}
      <group position={[0, 0, ZONE_Z.admission]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[12, 9]} />
          <meshStandardMaterial color="#0c264f" roughness={0.7} />
        </mesh>
        {/* Large Glowing Offer Letter Display */}
        <mesh position={[0, 2.05, -0.9]} castShadow>
          <boxGeometry args={[4.2, 2.45, 0.12]} />
          <meshStandardMaterial color="#1e293b" metalness={0.75} roughness={0.2} />
        </mesh>
        <mesh position={[0, 2.05, -0.82]}>
          <planeGeometry args={[3.95, 2.22]} />
          <meshStandardMaterial map={offerTex} emissiveMap={offerTex} emissive="#ffffff" emissiveIntensity={0.5} />
        </mesh>
        <PersonFigure position={[-1.85, 0, 0.9]} rotation={[0, 0.55, 0]} withBackpack gesture="celebrate" />
        <Sparkles count={80} scale={[7, 5, 5]} size={3.2} color="#fde047" />
      </group>
    </group>
  );
};

export default ApplicationScene;

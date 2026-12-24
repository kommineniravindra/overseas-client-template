import { useMemo } from "react";
import { ZONE_Z } from "./sceneData";
import { createScreenTexture, createWoodTexture } from "./textures";
import PersonFigure from "./PersonFigure";

const ExamPreparationScene = () => {
  const woodTex = useMemo(() => createWoodTexture(), []);
  const ieltsTex = useMemo(
    () =>
      createScreenTexture(
        "IELTS PREP",
        ["Listening • Reading", "Writing • Speaking", "Target: Band 6.5 – 8.0"],
        "PRACTICE TEST",
        "#f46d0a"
      ),
    []
  );
  const toeflTex = useMemo(
    () =>
      createScreenTexture(
        "TOEFL iBT",
        ["Academic English Skills", "Scored Mock Tests", "Target: 90 – 110+"],
        "ONLINE LAB",
        "#0284c7"
      ),
    []
  );
  const greTex = useMemo(
    () =>
      createScreenTexture(
        "GRE & GMAT",
        ["Quantitative Reasoning", "Verbal & Analytical", "Target: 315+ / 650+"],
        "MOCK EXAM",
        "#7c3aed"
      ),
    []
  );

  return (
    <group position={[0, 0, ZONE_Z.exams]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[12, 9]} />
        <meshStandardMaterial color="#13294d" roughness={0.78} />
      </mesh>

      {/* Study Desk */}
      <mesh position={[0, 0.8, 0]} castShadow receiveShadow>
        <boxGeometry args={[5.4, 0.12, 1.3]} />
        <meshStandardMaterial map={woodTex} roughness={0.48} />
      </mesh>

      {/* Three Glowing Exam Monitors (IELTS / TOEFL / GRE) */}
      {[
        [-1.8, ieltsTex, "#f46d0a"],
        [0, toeflTex, "#0284c7"],
        [1.8, greTex, "#7c3aed"],
      ].map(([x, tex]) => (
        <group key={x} position={[x, 1.48, -0.25]}>
          <mesh castShadow>
            <boxGeometry args={[1.5, 0.92, 0.08]} />
            <meshStandardMaterial color="#0f172a" metalness={0.7} roughness={0.25} />
          </mesh>
          <mesh position={[0, 0, 0.048]}>
            <planeGeometry args={[1.4, 0.82]} />
            <meshStandardMaterial map={tex} emissiveMap={tex} emissive="#ffffff" emissiveIntensity={0.4} />
          </mesh>
          <mesh position={[0, -0.55, -0.02]}>
            <cylinderGeometry args={[0.04, 0.08, 0.28, 12]} />
            <meshStandardMaterial color="#475569" metalness={0.8} roughness={0.25} />
          </mesh>
        </group>
      ))}

      {/* Stack of Prep Books */}
      {[0, 0.08, 0.16].map((by, i) => (
        <mesh key={by} position={[-2.2, 0.9 + by, 0.35]} rotation={[0, i * 0.12, 0]} castShadow>
          <boxGeometry args={[0.52, 0.075, 0.38]} />
          <meshStandardMaterial color={["#0a3e97", "#f46d0a", "#16a34a"][i]} />
        </mesh>
      ))}

      <PersonFigure
        position={[0, 0, 1.25]}
        rotation={[0, Math.PI, 0]}
        suitColor="#0a3e97"
        gesture="idle"
      />
    </group>
  );
};

export default ExamPreparationScene;

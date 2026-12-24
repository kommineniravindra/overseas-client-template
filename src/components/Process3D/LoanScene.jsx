import { useMemo } from "react";
import { ZONE_Z } from "./sceneData";
import { createMarbleTexture, createScreenTexture, createWoodTexture } from "./textures";
import PersonFigure from "./PersonFigure";

const LoanScene = () => {
  const marbleTex = useMemo(() => createMarbleTexture(), []);
  const woodTex = useMemo(() => createWoodTexture(), []);
  const loanTex = useMemo(
    () =>
      createScreenTexture(
        "EDUCATION LOAN",
        ["Collateral & Non-Collateral", "Co-Applicant Docs Verified", "Partner Bank Comparison", "Status: APPROVED ✓"],
        "FINANCIAL DESK",
        "#16a34a",
        "#07254a"
      ),
    []
  );

  return (
    <group position={[0, 0, ZONE_Z.loan]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[12, 9]} />
        <meshStandardMaterial map={marbleTex} roughness={0.35} />
      </mesh>

      {/* Bank Architecture Columns behind consultation desk */}
      {[-3.4, -1.7, 1.7, 3.4].map((cx) => (
        <mesh key={cx} position={[cx, 2.1, -2.5]} castShadow>
          <cylinderGeometry args={[0.24, 0.28, 4.2, 16]} />
          <meshStandardMaterial color="#e2e8f0" roughness={0.45} />
        </mesh>
      ))}

      {/* Financial Desk */}
      <mesh position={[0, 0.8, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.8, 0.12, 1.35]} />
        <meshStandardMaterial map={woodTex} roughness={0.4} />
      </mesh>

      {/* Loan Status Screen */}
      <mesh position={[0, 2.0, -1.45]} castShadow>
        <boxGeometry args={[3.6, 2.05, 0.12]} />
        <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.22} />
      </mesh>
      <mesh position={[0, 2.0, -1.37]}>
        <planeGeometry args={[3.4, 1.88]} />
        <meshStandardMaterial map={loanTex} emissiveMap={loanTex} emissive="#ffffff" emissiveIntensity={0.46} />
      </mesh>

      {/* Stacked Financial Folders */}
      {[0, 0.09, 0.18].map((y, i) => (
        <mesh key={y} position={[-1.05, 0.9 + y, 0.25]} castShadow>
          <boxGeometry args={[0.56, 0.08, 0.4]} />
          <meshStandardMaterial color={["#0284c7", "#f46d0a", "#16a34a"][i]} />
        </mesh>
      ))}

      {/* Bank Representative & Student */}
      <PersonFigure position={[-0.9, 0, -0.95]} suitColor="#07224d" gesture="talk" />
      <PersonFigure position={[1.15, 0, 1.0]} rotation={[0, -2.6, 0]} withBackpack gesture="idle" />
    </group>
  );
};

export default LoanScene;

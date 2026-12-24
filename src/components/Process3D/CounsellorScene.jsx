import { useMemo } from "react";
import { MODEL_REGISTRY, ZONE_Z } from "./sceneData";
import { createMarbleTexture, createWoodTexture } from "./textures";
import ModelAsset from "./ModelAsset";
import PersonFigure from "./PersonFigure";

const ProceduralCounsellorRoom = () => {
  const marbleTex = useMemo(() => createMarbleTexture(), []);
  const woodTex = useMemo(() => createWoodTexture(), []);

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[12, 9]} />
        <meshStandardMaterial map={marbleTex} roughness={0.35} />
      </mesh>

      {/* Executive Meeting Desk */}
      <group position={[0, 0, 0]}>
        <mesh position={[0, 0.8, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.4, 0.1, 1.55]} />
          <meshStandardMaterial map={woodTex} roughness={0.38} />
        </mesh>
        {[-1.45, 1.45].map((lx) => (
          <mesh key={lx} position={[lx, 0.39, 0]} castShadow>
            <boxGeometry args={[0.14, 0.78, 1.3]} />
            <meshStandardMaterial color="#0f172a" metalness={0.75} roughness={0.28} />
          </mesh>
        ))}

        {/* Laptop on table */}
        <group position={[0.2, 0.88, -0.05]} rotation={[0, -0.25, 0]}>
          <mesh>
            <boxGeometry args={[0.62, 0.03, 0.44]} />
            <meshStandardMaterial color="#334155" metalness={0.8} roughness={0.22} />
          </mesh>
          <mesh position={[0, 0.22, -0.2]} rotation={[-0.25, 0, 0]}>
            <boxGeometry args={[0.62, 0.42, 0.03]} />
            <meshStandardMaterial color="#0f172a" emissive="#38bdf8" emissiveIntensity={0.65} />
          </mesh>
        </group>

        {/* Passport, Academic Files & Notebook */}
        <mesh position={[-0.75, 0.86, 0.22]} rotation={[0, 0.18, 0]} castShadow>
          <boxGeometry args={[0.38, 0.03, 0.52]} />
          <meshStandardMaterial color="#f8fafc" />
        </mesh>
        <mesh position={[-1.08, 0.87, -0.15]} rotation={[0, -0.2, 0]} castShadow>
          <boxGeometry args={[0.16, 0.035, 0.23]} />
          <meshStandardMaterial color="#0b2e73" roughness={0.3} metalness={0.2} />
        </mesh>
        <mesh position={[0.92, 0.86, 0.28]} rotation={[0, 0.3, 0]}>
          <boxGeometry args={[0.36, 0.035, 0.46]} />
          <meshStandardMaterial color="#f46d0a" />
        </mesh>
      </group>

      {/* Two Ergonomic Chairs */}
      {[-1.25, 1.25].map((cz) => (
        <group key={cz} position={[0, 0, cz]}>
          <mesh position={[0, 0.46, 0]} castShadow>
            <boxGeometry args={[0.72, 0.1, 0.68]} />
            <meshStandardMaterial color="#1e293b" roughness={0.65} />
          </mesh>
          <mesh position={[0, 0.82, cz > 0 ? 0.3 : -0.3]} castShadow>
            <boxGeometry args={[0.72, 0.66, 0.1]} />
            <meshStandardMaterial color="#1e293b" roughness={0.65} />
          </mesh>
        </group>
      ))}

      {/* Counsellor & Student */}
      <ModelAsset
        url={MODEL_REGISTRY.counsellor}
        position={[0, 0, -1.2]}
        fallback={
          <PersonFigure
            position={[0, 0, -1.2]}
            suitColor="#07224d"
            gesture="talk"
          />
        }
      />
      <ModelAsset
        url={MODEL_REGISTRY.student}
        position={[0, 0, 1.2]}
        rotation={[0, Math.PI, 0]}
        fallback={
          <PersonFigure
            position={[0, 0, 1.2]}
            rotation={[0, Math.PI, 0]}
            suitColor="#0a3e97"
            withBackpack
            gesture="idle"
          />
        }
      />

      <pointLight position={[0, 3.6, 0.4]} intensity={1.6} color="#fff7ed" distance={12} />
    </group>
  );
};

const CounsellorScene = () => (
  <group position={[0, 0, ZONE_Z.counsellor]}>
    <ModelAsset url={MODEL_REGISTRY.office} fallback={<ProceduralCounsellorRoom />} />
  </group>
);

export default CounsellorScene;

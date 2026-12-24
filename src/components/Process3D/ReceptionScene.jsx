import { useMemo } from "react";
import { useLoader } from "@react-three/fiber";
import * as THREE from "three";
import { MODEL_REGISTRY, ZONE_Z } from "./sceneData";
import { createMarbleTexture, createWoodTexture } from "./textures";
import ModelAsset from "./ModelAsset";
import PersonFigure from "./PersonFigure";

const ProceduralReception = () => {
  const marbleTex = useMemo(() => createMarbleTexture(), []);
  const woodTex = useMemo(() => createWoodTexture(), []);
  const logoTex = useLoader(THREE.TextureLoader, "/logo.png");
  const emblemTex = useLoader(THREE.TextureLoader, "/favicon.png");

  return (
    <group>
      {/* Polished Marble Lobby Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[14, 10]} />
        <meshStandardMaterial map={marbleTex} roughness={0.22} metalness={0.14} />
      </mesh>

      {/* Side Glass Partitions */}
      {[-6.2, 6.2].map((wx) => (
        <mesh key={wx} position={[wx, 2.1, 0]}>
          <boxGeometry args={[0.16, 4.2, 10]} />
          <meshPhysicalMaterial
            color="#dbeafe"
            transparent
            opacity={0.34}
            roughness={0.1}
            clearcoat={1}
          />
        </mesh>
      ))}

      {/* Feature Reception Backdrop Wall */}
      <mesh position={[0, 2.1, -3.8]} receiveShadow>
        <boxGeometry args={[12.4, 4.2, 0.25]} />
        <meshStandardMaterial color="#f1f5f9" roughness={0.78} />
      </mesh>
      <mesh position={[0, 2.65, -3.62]}>
        <boxGeometry args={[5.4, 1.45, 0.1]} />
        <meshStandardMaterial color="#ffffff" roughness={0.24} />
      </mesh>
      <mesh position={[0, 2.65, -3.55]}>
        <planeGeometry args={[4.9, 1.2]} />
        <meshBasicMaterial map={logoTex} transparent />
      </mesh>

      {/* Wood & Marble Reception Desk */}
      <group position={[0, 0, -1.5]}>
        <mesh position={[0, 0.56, 0]} castShadow receiveShadow>
          <boxGeometry args={[4.4, 1.12, 0.95]} />
          <meshStandardMaterial map={woodTex} roughness={0.42} />
        </mesh>
        <mesh position={[0, 0.62, 0.485]}>
          <planeGeometry args={[0.7, 0.7]} />
          <meshBasicMaterial map={emblemTex} transparent />
        </mesh>
        <mesh position={[0, 1.16, 0]} castShadow>
          <boxGeometry args={[4.55, 0.08, 1.08]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.2} metalness={0.18} />
        </mesh>
        {/* Front LED accent strip */}
        <mesh position={[0, 0.12, 0.49]}>
          <boxGeometry args={[4.2, 0.05, 0.02]} />
          <meshStandardMaterial color="#f46d0a" emissive="#f46d0a" emissiveIntensity={1.6} />
        </mesh>
      </group>

      {/* Receptionist behind counter */}
      <PersonFigure
        position={[0, 0, -2.35]}
        suitColor="#0a3e97"
        hairColor="#2b1e16"
        gesture="talk"
      />

      {/* Waiting Area Lounge Chairs */}
      {[-3.6, -2.2, 2.2, 3.6].map((cx) => (
        <group key={cx} position={[cx, 0, 1.6]}>
          <mesh position={[0, 0.38, 0]} castShadow>
            <boxGeometry args={[0.92, 0.18, 0.85]} />
            <meshStandardMaterial color="#1e3a8a" roughness={0.75} />
          </mesh>
          <mesh position={[0, 0.72, 0.34]} castShadow>
            <boxGeometry args={[0.92, 0.65, 0.16]} />
            <meshStandardMaterial color="#1e3a8a" roughness={0.75} />
          </mesh>
        </group>
      ))}

      {/* Indoor Potted Plants */}
      {[-4.8, 4.8].map((px) => (
        <group key={px} position={[px, 0, -2.4]}>
          <mesh position={[0, 0.42, 0]} castShadow>
            <cylinderGeometry args={[0.32, 0.24, 0.84, 16]} />
            <meshStandardMaterial color="#e2e8f0" roughness={0.5} />
          </mesh>
          <mesh position={[0, 1.25, 0]} castShadow>
            <sphereGeometry args={[0.56, 14, 14]} />
            <meshStandardMaterial color="#15803d" roughness={0.85} />
          </mesh>
        </group>
      ))}

      {/* Warm Ceiling Light */}
      <pointLight position={[0, 3.8, -0.5]} intensity={1.8} color="#fff7ed" distance={14} />
    </group>
  );
};

const ReceptionScene = () => (
  <group position={[0, 0, ZONE_Z.reception]}>
    <ModelAsset url={MODEL_REGISTRY.reception} fallback={<ProceduralReception />} />
  </group>
);

export default ReceptionScene;

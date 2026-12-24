import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import { MODEL_REGISTRY, ZONE_Z } from "./sceneData";
import { createSignTexture } from "./textures";
import ModelAsset from "./ModelAsset";
import PersonFigure from "./PersonFigure";

const ProceduralUniversity = () => {
  const capRef = useRef();
  const signTex = useMemo(
    () =>
      createSignTexture(
        "GLOBAL UNIVERSITY CAMPUS",
        "YOUR FUTURE STARTS HERE",
        "#07224d",
        "#7c3aed"
      ),
    []
  );

  useFrame((state) => {
    if (capRef.current) {
      capRef.current.position.y = 4.2 + Math.sin(state.clock.elapsedTime * 1.8) * 0.16;
      capRef.current.rotation.y = state.clock.elapsedTime * 0.7;
    }
  });

  return (
    <group>
      {/* Lush Campus Greenery Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[20, 14]} />
        <meshStandardMaterial color="#166534" roughness={0.9} />
      </mesh>
      {/* Paved Walkway */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 1.5]} receiveShadow>
        <planeGeometry args={[3.4, 9]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.78} />
      </mesh>

      {/* Main Classical Campus Building & Library Dome */}
      <group position={[0, 0, -2.5]}>
        <mesh position={[0, 1.85, 0]} castShadow receiveShadow>
          <boxGeometry args={[8.4, 3.7, 2.8]} />
          <meshStandardMaterial color="#f1f5f9" roughness={0.58} />
        </mesh>
        <mesh position={[0, 4.15, 0]}>
          <sphereGeometry args={[1.45, 28, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#0a3e97" roughness={0.28} metalness={0.45} />
        </mesh>
        {[-3.0, -1.5, 0, 1.5, 3.0].map((cx) => (
          <mesh key={cx} position={[cx, 1.8, 1.48]} castShadow>
            <cylinderGeometry args={[0.17, 0.2, 3.5, 14]} />
            <meshStandardMaterial color="#e2e8f0" />
          </mesh>
        ))}
        {/* Campus Entrance Sign */}
        <mesh position={[0, 3.35, 1.52]}>
          <boxGeometry args={[4.8, 0.72, 0.1]} />
          <meshStandardMaterial map={signTex} />
        </mesh>
      </group>

      {/* Campus Trees */}
      {[-5.4, 5.4, -4.2, 4.2].map((tx, i) => (
        <group key={tx} position={[tx, 0, i < 2 ? -0.5 : 2.2]}>
          <mesh position={[0, 0.9, 0]} castShadow>
            <cylinderGeometry args={[0.13, 0.19, 1.8, 10]} />
            <meshStandardMaterial color="#5c3a21" />
          </mesh>
          <mesh position={[0, 2.4, 0]} castShadow>
            <dodecahedronGeometry args={[1.05, 1]} />
            <meshStandardMaterial color="#15803d" roughness={0.85} />
          </mesh>
        </group>
      ))}

      {/* Floating Celebration Graduation Cap */}
      <group ref={capRef} position={[0, 4.2, 0.8]}>
        <mesh rotation={[0, Math.PI / 4, 0]}>
          <boxGeometry args={[0.92, 0.09, 0.92]} />
          <meshStandardMaterial color="#07224d" />
        </mesh>
        <mesh position={[0, -0.16, 0]}>
          <cylinderGeometry args={[0.28, 0.34, 0.3, 16]} />
          <meshStandardMaterial color="#f46d0a" />
        </mesh>
      </group>

      {/* Arriving Student & International Classmates */}
      <PersonFigure
        position={[0, 0, 1.4]}
        rotation={[0, Math.PI, 0]}
        withBackpack
        withSuitcase
        gesture="celebrate"
      />
      <PersonFigure
        position={[-1.75, 0, 1.9]}
        rotation={[0, 0.45, 0]}
        suitColor="#e11d48"
        skinColor="#f1c29b"
        gesture="talk"
      />
      <PersonFigure
        position={[1.75, 0, 1.9]}
        rotation={[0, -0.45, 0]}
        suitColor="#0d9488"
        skinColor="#8d5524"
        gesture="celebrate"
      />

      <Sparkles count={80} scale={[10, 6, 8]} size={2.8} color="#fde047" />
    </group>
  );
};

const UniversityScene = () => (
  <group position={[0, 0, ZONE_Z.university]}>
    <ModelAsset url={MODEL_REGISTRY.university} fallback={<ProceduralUniversity />} />
  </group>
);

export default UniversityScene;

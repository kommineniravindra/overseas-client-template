import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { ZONE_Z } from "./sceneData";
import { createScreenTexture } from "./textures";
import PersonFigure from "./PersonFigure";

/* Scenes 9 (Visa Docs & Biometrics) & 10 (Passport Opening + VISA APPROVED!) */
const VisaScene = () => {
  const coverRef = useRef();
  const stampRef = useRef();
  const ringRef = useRef();

  const visaTex = useMemo(
    () =>
      createScreenTexture(
        "VISA APPROVED!",
        ["Student Visa Granted ✓", "Passport Verified", "Ready for International Travel"],
        "EMBASSY SEAL",
        "#16a34a",
        "#064e3b"
      ),
    []
  );

  const docsTex = useMemo(
    () =>
      createScreenTexture(
        "VISA & BIOMETRICS",
        ["Passport & Offer Letter ✓", "Financial Proof Verified ✓", "Biometrics & Photo Slot ✓", "Embassy Filing Complete"],
        "CHECKLIST",
        "#6366f1"
      ),
    []
  );

  useFrame((state) => {
    const cycle = state.clock.elapsedTime % 4.6;
    if (coverRef.current) {
      coverRef.current.rotation.y = -Math.PI * 0.9 * Math.min(1, cycle / 1.15);
    }
    if (stampRef.current) {
      if (cycle < 1.2) {
        stampRef.current.visible = false;
        stampRef.current.position.y = 2.8;
      } else if (cycle < 1.6) {
        stampRef.current.visible = true;
        const p = (cycle - 1.2) / 0.4;
        stampRef.current.position.y = 2.8 - p * 2.15;
      } else if (cycle < 2.2) {
        stampRef.current.visible = true;
        const p = (cycle - 1.6) / 0.6;
        stampRef.current.position.y = 0.65 + p * 0.95;
      } else {
        stampRef.current.visible = false;
      }
    }
    if (ringRef.current) {
      if (cycle > 1.55 && cycle < 2.95) {
        const p = (cycle - 1.55) / 1.4;
        ringRef.current.visible = true;
        ringRef.current.scale.setScalar(0.6 + p * 2.4);
        ringRef.current.material.opacity = 0.85 * (1 - p);
      } else {
        ringRef.current.visible = false;
      }
    }
  });

  return (
    <group>
      {/* ZONE 9: Visa Documentation & Biometrics */}
      <group position={[0, 0, ZONE_Z.visa]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[12, 9]} />
          <meshStandardMaterial color="#10254a" roughness={0.76} />
        </mesh>
        {/* Embassy Glass Partition Desk */}
        <mesh position={[0, 0.72, -0.3]} castShadow>
          <boxGeometry args={[4.4, 1.44, 0.95]} />
          <meshStandardMaterial color="#e2e8f0" roughness={0.45} />
        </mesh>
        <mesh position={[0, 1.9, -0.3]}>
          <boxGeometry args={[4.2, 0.96, 0.08]} />
          <meshPhysicalMaterial color="#bae6fd" transparent opacity={0.35} roughness={0.08} clearcoat={1} />
        </mesh>
        {/* Checklist Screen */}
        <mesh position={[-1.05, 1.85, -1.2]}>
          <boxGeometry args={[2.9, 1.65, 0.1]} />
          <meshStandardMaterial color="#0f172a" />
        </mesh>
        <mesh position={[-1.05, 1.85, -1.13]}>
          <planeGeometry args={[2.72, 1.5]} />
          <meshStandardMaterial map={docsTex} emissiveMap={docsTex} emissive="#ffffff" emissiveIntensity={0.44} />
        </mesh>
        {/* Glowing Biometrics Scanner Pad */}
        <mesh position={[1.15, 1.48, 0.02]}>
          <boxGeometry args={[0.56, 0.06, 0.44]} />
          <meshStandardMaterial color="#0ea5e9" emissive="#38bdf8" emissiveIntensity={1.6} />
        </mesh>
        <PersonFigure position={[1.25, 0, 1.15]} rotation={[0, -2.7, 0]} withBackpack withPassport gesture="idle" />
      </group>

      {/* ZONE 10: Dramatic 3D Opening Passport + Green VISA APPROVED Stamp */}
      <group position={[0, 0, ZONE_Z.visaapproved]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[12, 9]} />
          <meshStandardMaterial color="#052e16" roughness={0.78} />
        </mesh>
        <group position={[0, 0.55, 0]} rotation={[0.25, -0.15, 0]}>
          {/* Right Visa Page */}
          <mesh position={[0.92, 0, 0]} receiveShadow castShadow>
            <boxGeometry args={[1.82, 0.14, 2.55]} />
            <meshStandardMaterial map={visaTex} emissiveMap={visaTex} emissive="#22c55e" emissiveIntensity={0.28} />
          </mesh>
          {/* Left Hinged Indian Passport Cover */}
          <group ref={coverRef} position={[0, 0.02, 0]}>
            <mesh position={[0.92, 0.05, 0]} castShadow>
              <boxGeometry args={[1.82, 0.12, 2.55]} />
              <meshStandardMaterial color="#0b2e73" roughness={0.32} metalness={0.35} />
            </mesh>
          </group>
          {/* 3D Rubber Stamp */}
          <group ref={stampRef} position={[0.95, 1.6, 0.1]}>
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
          {/* Impact Shockwave Ring */}
          <mesh ref={ringRef} position={[0.92, 0.12, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.75, 0.94, 32]} />
            <meshBasicMaterial color="#4ade80" transparent opacity={0.8} side={THREE.DoubleSide} />
          </mesh>
        </group>
        <PersonFigure position={[-2.1, 0, 0.8]} rotation={[0, 0.5, 0]} withBackpack gesture="celebrate" />
        <Sparkles count={75} scale={[7, 5, 5]} size={2.9} color="#4ade80" />
      </group>
    </group>
  );
};

export default VisaScene;

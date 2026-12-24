import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

/**
 * Shared architectural human silhouette/character builder with natural idle/walk/gesture motion.
 * Used as fallback whenever /models/student.glb or /models/counsellor.glb are not yet supplied.
 */
const PersonFigure = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  suitColor = "#0a3e97",
  pantsColor = "#1e293b",
  skinColor = "#c88d65",
  hairColor = "#1c1917",
  withBackpack = false,
  withPassport = false,
  withSuitcase = false,
  gesture = "idle", // "idle" | "talk" | "point" | "walk" | "sit" | "celebrate"
}) => {
  const rootRef = useRef();
  const lArm = useRef();
  const rArm = useRef();
  const lLeg = useRef();
  const rLeg = useRef();
  const head = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (rootRef.current && gesture !== "sit") {
      rootRef.current.position.y =
        position[1] +
        (gesture === "celebrate" ? Math.abs(Math.sin(t * 4)) * 0.14 : Math.sin(t * 1.9) * 0.018);
    }
    if (head.current) {
      head.current.rotation.y = Math.sin(t * 0.8) * 0.08;
      head.current.rotation.x = gesture === "talk" ? Math.sin(t * 2.2) * 0.06 : 0;
    }

    if (gesture === "walk") {
      if (lLeg.current) lLeg.current.rotation.x = Math.sin(t * 4.4) * 0.36;
      if (rLeg.current) rLeg.current.rotation.x = -Math.sin(t * 4.4) * 0.36;
      if (lArm.current) lArm.current.rotation.x = -Math.sin(t * 4.4) * 0.28;
      if (rArm.current) rArm.current.rotation.x = Math.sin(t * 4.4) * 0.28;
    } else if (gesture === "talk") {
      if (rArm.current) {
        rArm.current.rotation.x = -0.65 + Math.sin(t * 3.1) * 0.22;
        rArm.current.rotation.z = -0.25;
      }
      if (lArm.current) {
        lArm.current.rotation.x = -0.35 + Math.cos(t * 2.6) * 0.14;
        lArm.current.rotation.z = 0.2;
      }
    } else if (gesture === "point") {
      if (rArm.current) {
        rArm.current.rotation.x = -1.25 + Math.sin(t * 1.8) * 0.08;
        rArm.current.rotation.z = -0.35;
      }
      if (lArm.current) lArm.current.rotation.x = -0.1;
    } else if (gesture === "sit") {
      if (lLeg.current) lLeg.current.rotation.x = -1.48;
      if (rLeg.current) rLeg.current.rotation.x = -1.48;
      if (lArm.current) lArm.current.rotation.x = -0.55;
      if (rArm.current) rArm.current.rotation.x = -0.55;
    } else if (gesture === "celebrate") {
      if (lArm.current) lArm.current.rotation.z = 2.4 + Math.sin(t * 5) * 0.18;
      if (rArm.current) rArm.current.rotation.z = -2.4 - Math.sin(t * 5) * 0.18;
    } else {
      if (lArm.current) lArm.current.rotation.z = 0.1;
      if (rArm.current) rArm.current.rotation.z = -0.1;
    }
  });

  return (
    <group ref={rootRef} position={position} rotation={rotation} scale={scale}>
      {/* Legs */}
      <group ref={lLeg} position={[-0.12, 0.72, 0]}>
        <mesh position={[0, -0.32, 0]} castShadow>
          <capsuleGeometry args={[0.08, 0.46, 8, 12]} />
          <meshStandardMaterial color={pantsColor} roughness={0.78} />
        </mesh>
        <mesh position={[0, -0.66, 0.06]} castShadow>
          <boxGeometry args={[0.14, 0.09, 0.25]} />
          <meshStandardMaterial color="#0f172a" roughness={0.45} />
        </mesh>
      </group>
      <group ref={rLeg} position={[0.12, 0.72, 0]}>
        <mesh position={[0, -0.32, 0]} castShadow>
          <capsuleGeometry args={[0.08, 0.46, 8, 12]} />
          <meshStandardMaterial color={pantsColor} roughness={0.78} />
        </mesh>
        <mesh position={[0, -0.66, 0.06]} castShadow>
          <boxGeometry args={[0.14, 0.09, 0.25]} />
          <meshStandardMaterial color="#0f172a" roughness={0.45} />
        </mesh>
      </group>

      {/* Torso */}
      <mesh position={[0, 1.07, 0]} castShadow receiveShadow>
        <capsuleGeometry args={[0.2, 0.4, 8, 16]} />
        <meshStandardMaterial color={suitColor} roughness={0.55} />
      </mesh>
      {/* Shirt collar accent */}
      <mesh position={[0, 1.24, 0.16]}>
        <boxGeometry args={[0.1, 0.18, 0.06]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.4} />
      </mesh>

      {/* Optional Backpack */}
      {withBackpack && (
        <mesh position={[0, 1.08, -0.22]} castShadow>
          <boxGeometry args={[0.32, 0.44, 0.18]} />
          <meshStandardMaterial color="#f46d0a" roughness={0.62} />
        </mesh>
      )}

      {/* Left Arm */}
      <group ref={lArm} position={[-0.27, 1.25, 0]}>
        <mesh position={[0, -0.22, 0]} castShadow>
          <capsuleGeometry args={[0.062, 0.34, 6, 10]} />
          <meshStandardMaterial color={suitColor} roughness={0.55} />
        </mesh>
        <mesh position={[0, -0.45, 0]}>
          <sphereGeometry args={[0.06, 10, 10]} />
          <meshStandardMaterial color={skinColor} roughness={0.62} />
        </mesh>
      </group>

      {/* Right Arm + optional passport */}
      <group ref={rArm} position={[0.27, 1.25, 0]}>
        <mesh position={[0, -0.22, 0]} castShadow>
          <capsuleGeometry args={[0.062, 0.34, 6, 10]} />
          <meshStandardMaterial color={suitColor} roughness={0.55} />
        </mesh>
        <mesh position={[0, -0.45, 0]}>
          <sphereGeometry args={[0.06, 10, 10]} />
          <meshStandardMaterial color={skinColor} roughness={0.62} />
        </mesh>
        {withPassport && (
          <mesh position={[0.02, -0.45, 0.11]} rotation={[0.35, 0, 0]} castShadow>
            <boxGeometry args={[0.12, 0.18, 0.022]} />
            <meshStandardMaterial color="#0b2e73" roughness={0.35} metalness={0.25} />
          </mesh>
        )}
      </group>

      {/* Head */}
      <group ref={head} position={[0, 1.56, 0]}>
        <mesh position={[0, -0.14, 0]}>
          <cylinderGeometry args={[0.06, 0.07, 0.12, 10]} />
          <meshStandardMaterial color={skinColor} roughness={0.62} />
        </mesh>
        <mesh castShadow>
          <sphereGeometry args={[0.185, 18, 18]} />
          <meshStandardMaterial color={skinColor} roughness={0.58} />
        </mesh>
        <mesh position={[0, 0.05, -0.02]}>
          <sphereGeometry args={[0.194, 18, 14, 0, Math.PI * 2, 0, Math.PI * 0.56]} />
          <meshStandardMaterial color={hairColor} roughness={0.85} />
        </mesh>
      </group>

      {/* Optional Rolling Suitcase */}
      {withSuitcase && (
        <group position={[0.5, 0.35, 0]}>
          <mesh castShadow>
            <boxGeometry args={[0.34, 0.56, 0.22]} />
            <meshStandardMaterial color="#07224d" roughness={0.32} metalness={0.35} />
          </mesh>
          <mesh position={[0, 0.02, 0.115]}>
            <boxGeometry args={[0.24, 0.34, 0.02]} />
            <meshStandardMaterial color="#f46d0a" roughness={0.45} />
          </mesh>
          <mesh position={[0, 0.44, 0]}>
            <boxGeometry args={[0.16, 0.24, 0.03]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.8} roughness={0.2} />
          </mesh>
        </group>
      )}
    </group>
  );
};

export default PersonFigure;

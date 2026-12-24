import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

/**
 * Stylized articulated 3D Indian student character.
 * Modular so a custom Blender/Sketchfab .glb model can replace it anytime.
 */
const StudentModel = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  shirtColor = "#0a3e97",
  pantsColor = "#1e293b",
  backpackColor = "#f46d0a",
  skinColor = "#c88d65",
  withBackpack = true,
  withPassport = false,
  withSuitcase = false,
  pose = "idle", // "idle" | "walk" | "wave" | "celebrate" | "sit"
}) => {
  const rootRef = useRef();
  const leftArmRef = useRef();
  const rightArmRef = useRef();
  const leftLegRef = useRef();
  const rightLegRef = useRef();
  const headRef = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;

    if (rootRef.current && pose !== "sit") {
      rootRef.current.position.y = position[1] + Math.sin(t * 2.2) * 0.025;
    }

    if (headRef.current) {
      headRef.current.rotation.y = Math.sin(t * 0.9) * 0.1;
      headRef.current.rotation.x = Math.sin(t * 1.3) * 0.04;
    }

    if (pose === "walk") {
      if (leftLegRef.current) leftLegRef.current.rotation.x = Math.sin(t * 5) * 0.42;
      if (rightLegRef.current) rightLegRef.current.rotation.x = -Math.sin(t * 5) * 0.42;
      if (leftArmRef.current) leftArmRef.current.rotation.x = -Math.sin(t * 5) * 0.35;
      if (rightArmRef.current) rightArmRef.current.rotation.x = Math.sin(t * 5) * 0.35;
    } else if (pose === "wave") {
      if (rightArmRef.current) {
        rightArmRef.current.rotation.z = -2.45 + Math.sin(t * 5.2) * 0.28;
        rightArmRef.current.rotation.x = 0;
      }
      if (leftArmRef.current) {
        leftArmRef.current.rotation.z = 0.12;
        leftArmRef.current.rotation.x = 0;
      }
    } else if (pose === "celebrate") {
      if (leftArmRef.current) leftArmRef.current.rotation.z = 2.45 + Math.sin(t * 6) * 0.18;
      if (rightArmRef.current) rightArmRef.current.rotation.z = -2.45 - Math.sin(t * 6) * 0.18;
      if (rootRef.current) rootRef.current.position.y = position[1] + Math.abs(Math.sin(t * 4.5)) * 0.16;
    } else if (pose === "sit") {
      if (leftLegRef.current) leftLegRef.current.rotation.x = -1.45;
      if (rightLegRef.current) rightLegRef.current.rotation.x = -1.45;
      if (leftArmRef.current) leftArmRef.current.rotation.x = -0.65;
      if (rightArmRef.current) rightArmRef.current.rotation.x = -0.65;
    } else {
      if (leftLegRef.current) leftLegRef.current.rotation.x = 0;
      if (rightLegRef.current) rightLegRef.current.rotation.x = 0;
      if (leftArmRef.current) leftArmRef.current.rotation.z = 0.1 + Math.sin(t * 1.8) * 0.03;
      if (rightArmRef.current) rightArmRef.current.rotation.z = -0.1 - Math.sin(t * 1.8) * 0.03;
    }
  });

  return (
    <group ref={rootRef} position={position} rotation={rotation} scale={scale}>
      {/* Legs */}
      <group ref={leftLegRef} position={[-0.14, 0.72, 0]}>
        <mesh position={[0, -0.32, 0]} castShadow receiveShadow>
          <capsuleGeometry args={[0.09, 0.46, 6, 12]} />
          <meshStandardMaterial color={pantsColor} roughness={0.78} />
        </mesh>
        <mesh position={[0, -0.64, 0.06]} castShadow>
          <boxGeometry args={[0.16, 0.1, 0.28]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.5} />
        </mesh>
      </group>

      <group ref={rightLegRef} position={[0.14, 0.72, 0]}>
        <mesh position={[0, -0.32, 0]} castShadow receiveShadow>
          <capsuleGeometry args={[0.09, 0.46, 6, 12]} />
          <meshStandardMaterial color={pantsColor} roughness={0.78} />
        </mesh>
        <mesh position={[0, -0.64, 0.06]} castShadow>
          <boxGeometry args={[0.16, 0.1, 0.28]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.5} />
        </mesh>
      </group>

      {/* Torso / Jacket */}
      <mesh position={[0, 1.06, 0]} castShadow receiveShadow>
        <capsuleGeometry args={[0.22, 0.38, 8, 16]} />
        <meshStandardMaterial color={shirtColor} roughness={0.62} />
      </mesh>
      {/* Crisp inner collar stripe */}
      <mesh position={[0, 1.12, 0.19]}>
        <boxGeometry args={[0.11, 0.38, 0.06]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.5} />
      </mesh>

      {/* Backpack */}
      {withBackpack && (
        <group position={[0, 1.08, -0.25]}>
          <mesh castShadow>
            <boxGeometry args={[0.36, 0.46, 0.2]} />
            <meshStandardMaterial color={backpackColor} roughness={0.55} />
          </mesh>
          <mesh position={[0, -0.06, -0.11]}>
            <boxGeometry args={[0.28, 0.22, 0.06]} />
            <meshStandardMaterial color="#ea580c" roughness={0.5} />
          </mesh>
          {/* Straps */}
          <mesh position={[-0.14, 0.04, 0.18]}>
            <boxGeometry args={[0.05, 0.44, 0.2]} />
            <meshStandardMaterial color="#c2410c" roughness={0.6} />
          </mesh>
          <mesh position={[0.14, 0.04, 0.18]}>
            <boxGeometry args={[0.05, 0.44, 0.2]} />
            <meshStandardMaterial color="#c2410c" roughness={0.6} />
          </mesh>
        </group>
      )}

      {/* Left Arm */}
      <group ref={leftArmRef} position={[-0.29, 1.24, 0]}>
        <mesh position={[0, -0.22, 0]} castShadow>
          <capsuleGeometry args={[0.07, 0.34, 6, 10]} />
          <meshStandardMaterial color={shirtColor} roughness={0.62} />
        </mesh>
        <mesh position={[0, -0.45, 0]} castShadow>
          <sphereGeometry args={[0.07, 12, 12]} />
          <meshStandardMaterial color={skinColor} roughness={0.65} />
        </mesh>
      </group>

      {/* Right Arm (+ optional passport) */}
      <group ref={rightArmRef} position={[0.29, 1.24, 0]}>
        <mesh position={[0, -0.22, 0]} castShadow>
          <capsuleGeometry args={[0.07, 0.34, 6, 10]} />
          <meshStandardMaterial color={shirtColor} roughness={0.62} />
        </mesh>
        <mesh position={[0, -0.45, 0]} castShadow>
          <sphereGeometry args={[0.07, 12, 12]} />
          <meshStandardMaterial color={skinColor} roughness={0.65} />
        </mesh>
        {withPassport && (
          <group position={[0.02, -0.46, 0.12]} rotation={[0.4, 0.1, 0]}>
            <mesh castShadow>
              <boxGeometry args={[0.14, 0.2, 0.025]} />
              <meshStandardMaterial color="#0b2e73" roughness={0.35} metalness={0.2} />
            </mesh>
            <mesh position={[0, 0.02, 0.015]}>
              <circleGeometry args={[0.032, 12]} />
              <meshStandardMaterial color="#fbbf24" metalness={0.8} roughness={0.25} />
            </mesh>
          </group>
        )}
      </group>

      {/* Neck & Head */}
      <group ref={headRef} position={[0, 1.56, 0]}>
        <mesh position={[0, -0.14, 0]}>
          <cylinderGeometry args={[0.065, 0.075, 0.12, 12]} />
          <meshStandardMaterial color={skinColor} roughness={0.65} />
        </mesh>
        <mesh castShadow>
          <sphereGeometry args={[0.21, 20, 20]} />
          <meshStandardMaterial color={skinColor} roughness={0.6} />
        </mesh>
        {/* Styled dark hair */}
        <mesh position={[0, 0.06, -0.02]} castShadow>
          <sphereGeometry args={[0.218, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.58]} />
          <meshStandardMaterial color="#1f1b18" roughness={0.85} />
        </mesh>
        {/* Eyes */}
        <mesh position={[-0.07, 0.01, 0.185]}>
          <sphereGeometry args={[0.022, 10, 10]} />
          <meshStandardMaterial color="#0f172a" />
        </mesh>
        <mesh position={[0.07, 0.01, 0.185]}>
          <sphereGeometry args={[0.022, 10, 10]} />
          <meshStandardMaterial color="#0f172a" />
        </mesh>
        {/* Subtle smile arc */}
        <mesh position={[0, -0.07, 0.185]} rotation={[0, 0, Math.PI]}>
          <torusGeometry args={[0.045, 0.009, 8, 16, Math.PI]} />
          <meshStandardMaterial color="#6b3019" />
        </mesh>
      </group>

      {/* Optional rolling suitcase beside student */}
      {withSuitcase && (
        <group position={[0.56, 0.36, 0.04]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[0.38, 0.58, 0.24]} />
            <meshStandardMaterial color="#07224d" roughness={0.35} metalness={0.25} />
          </mesh>
          <mesh position={[0, 0.02, 0.125]}>
            <boxGeometry args={[0.26, 0.38, 0.02]} />
            <meshStandardMaterial color="#f46d0a" roughness={0.45} />
          </mesh>
          {/* Telescoping handle */}
          <mesh position={[-0.07, 0.42, 0]}>
            <cylinderGeometry args={[0.015, 0.015, 0.32, 8]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.8} roughness={0.2} />
          </mesh>
          <mesh position={[0.07, 0.42, 0]}>
            <cylinderGeometry args={[0.015, 0.015, 0.32, 8]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.8} roughness={0.2} />
          </mesh>
          <mesh position={[0, 0.58, 0]}>
            <boxGeometry args={[0.18, 0.035, 0.035]} />
            <meshStandardMaterial color="#1e293b" />
          </mesh>
          {/* Wheels */}
          {[-0.12, 0.12].map((wx) => (
            <mesh key={wx} position={[wx, -0.31, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.045, 0.045, 0.05, 12]} />
              <meshStandardMaterial color="#0f172a" />
            </mesh>
          ))}
        </group>
      )}
    </group>
  );
};

export default StudentModel;

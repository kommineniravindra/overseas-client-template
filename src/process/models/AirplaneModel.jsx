import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

/**
 * Detailed stylized 3D commercial passenger jet with brand livery,
 * swept wings, winglets, spinning turbofans, and beacon lights.
 */
const AirplaneModel = ({ position = [0, 0, 0], rotation = [0, 0, 0], scale = 1 }) => {
  const fanLeft = useRef();
  const fanRight = useRef();
  const beaconRef = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (fanLeft.current) fanLeft.current.rotation.z = t * 18;
    if (fanRight.current) fanRight.current.rotation.z = -t * 18;
    if (beaconRef.current) {
      beaconRef.current.intensity = Math.sin(t * 7) > 0.65 ? 2.5 : 0.1;
    }
  });

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Main Fuselage (aligned along +X nose forward) */}
      <mesh rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow>
        <capsuleGeometry args={[0.26, 2.55, 12, 24]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.22} metalness={0.35} />
      </mesh>

      {/* Orange Brand Stripe */}
      <mesh position={[0.02, -0.02, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.266, 0.266, 2.25, 24, 1, true]} />
        <meshStandardMaterial
          color="#f46d0a"
          roughness={0.3}
          metalness={0.2}
          transparent
          opacity={0.92}
        />
      </mesh>

      {/* Cockpit Windshield */}
      <mesh position={[1.22, 0.11, 0]} rotation={[0, 0, -0.45]}>
        <boxGeometry args={[0.28, 0.12, 0.28]} />
        <meshStandardMaterial color="#07224d" roughness={0.1} metalness={0.9} />
      </mesh>

      {/* Passenger Windows Row */}
      {[-0.8, -0.55, -0.3, -0.05, 0.2, 0.45, 0.7, 0.92].map((wx) => (
        <group key={wx}>
          <mesh position={[wx, 0.08, 0.252]}>
            <boxGeometry args={[0.1, 0.07, 0.02]} />
            <meshStandardMaterial color="#0b3a82" emissive="#60a5fa" emissiveIntensity={0.45} />
          </mesh>
          <mesh position={[wx, 0.08, -0.252]}>
            <boxGeometry args={[0.1, 0.07, 0.02]} />
            <meshStandardMaterial color="#0b3a82" emissive="#60a5fa" emissiveIntensity={0.45} />
          </mesh>
        </group>
      ))}

      {/* Swept Main Wings */}
      <mesh position={[0.02, -0.07, 1.15]} rotation={[0.04, -0.34, 0]} castShadow>
        <boxGeometry args={[0.62, 0.055, 2.15]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.28} metalness={0.45} />
      </mesh>
      <mesh position={[0.02, -0.07, -1.15]} rotation={[-0.04, 0.34, 0]} castShadow>
        <boxGeometry args={[0.62, 0.055, 2.15]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.28} metalness={0.45} />
      </mesh>

      {/* Orange Winglets */}
      <mesh position={[-0.36, 0.14, 2.18]} rotation={[0.18, -0.25, 0.28]}>
        <boxGeometry args={[0.24, 0.42, 0.045]} />
        <meshStandardMaterial color="#f46d0a" roughness={0.3} />
      </mesh>
      <mesh position={[-0.36, 0.14, -2.18]} rotation={[-0.18, 0.25, 0.28]}>
        <boxGeometry args={[0.24, 0.42, 0.045]} />
        <meshStandardMaterial color="#f46d0a" roughness={0.3} />
      </mesh>

      {/* Left & Right Turbofan Engines */}
      {[0.78, -0.78].map((ez, i) => (
        <group key={ez} position={[0.12, -0.22, ez]}>
          <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.14, 0.12, 0.56, 18]} />
            <meshStandardMaterial color="#0a3e97" roughness={0.3} metalness={0.55} />
          </mesh>
          <mesh ref={i === 0 ? fanLeft : fanRight} position={[0.29, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.11, 0.11, 0.03, 12]} />
            <meshStandardMaterial color="#334155" metalness={0.85} roughness={0.2} />
          </mesh>
        </group>
      ))}

      {/* Vertical Tail Fin */}
      <mesh position={[-1.24, 0.54, 0]} rotation={[0, 0, 0.36]} castShadow>
        <boxGeometry args={[0.56, 0.9, 0.06]} />
        <meshStandardMaterial color="#0a3e97" roughness={0.3} metalness={0.3} />
      </mesh>
      <mesh position={[-1.36, 0.68, 0]} rotation={[0, 0, 0.36]}>
        <boxGeometry args={[0.24, 0.52, 0.066]} />
        <meshStandardMaterial color="#f46d0a" roughness={0.3} />
      </mesh>

      {/* Horizontal Stabilizers */}
      <mesh position={[-1.26, 0.04, 0.56]} rotation={[0, -0.36, 0]}>
        <boxGeometry args={[0.38, 0.045, 0.92]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.28} metalness={0.4} />
      </mesh>
      <mesh position={[-1.26, 0.04, -0.56]} rotation={[0, 0.36, 0]}>
        <boxGeometry args={[0.38, 0.045, 0.92]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.28} metalness={0.4} />
      </mesh>

      {/* Wing Navigation Lights & Strobe */}
      <mesh position={[-0.36, 0.02, 2.22]}>
        <sphereGeometry args={[0.04, 8, 8]} />
        <meshBasicMaterial color="#22c55e" />
      </mesh>
      <mesh position={[-0.36, 0.02, -2.22]}>
        <sphereGeometry args={[0.04, 8, 8]} />
        <meshBasicMaterial color="#ef4444" />
      </mesh>
      <pointLight ref={beaconRef} position={[-1.2, 0.98, 0]} color="#fb923c" distance={3} />
    </group>
  );
};

export default AirplaneModel;

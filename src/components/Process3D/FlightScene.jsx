import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { MODEL_REGISTRY, ZONE_Z } from "./sceneData";
import ModelAsset from "./ModelAsset";
import { ProceduralAirplane } from "./AirportScene";

const FlightScene = () => {
  const jetRef = useRef();
  const cloudsRef = useRef();

  const routeGeom = useMemo(() => {
    const curve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(-5.5, -1.6, -1.2),
      new THREE.Vector3(0, 1.4, -0.8),
      new THREE.Vector3(5.5, -1.2, -1.2)
    );
    return new THREE.TubeGeometry(curve, 40, 0.045, 8, false);
  }, []);

  const clouds = useMemo(
    () => [
      [-4.2, 0.4, -3.5, 1.2],
      [-1.4, -0.6, -2.5, 1.0],
      [2.1, 0.3, -3.8, 1.35],
      [4.5, -0.5, -2.2, 1.1],
      [-2.8, -1.1, 1.6, 0.9],
      [2.2, -1.0, 2.0, 1.1],
    ],
    []
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (jetRef.current) {
      jetRef.current.position.y = 1.6 + Math.sin(t * 1.4) * 0.2;
      jetRef.current.rotation.z = 0.08 + Math.sin(t * 0.9) * 0.03;
      jetRef.current.rotation.x = Math.sin(t * 0.7) * 0.04;
    }
    if (cloudsRef.current) {
      cloudsRef.current.position.x = -((t * 1.8) % 9) + 3.5;
    }
  });

  return (
    <group position={[0, 0, ZONE_Z.flight]}>
      {/* Earth Curve / Ocean Surface below */}
      <mesh position={[0, -5.8, -2]} rotation={[0.1, 0, 0]}>
        <sphereGeometry args={[5.5, 36, 36]} />
        <meshStandardMaterial color="#0b468c" roughness={0.35} metalness={0.45} />
      </mesh>

      {/* Glowing International Flight Route Arc */}
      <mesh geometry={routeGeom} position={[0, 1.1, 0]}>
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.85} />
      </mesh>

      {/* Moving 3D Cloud Banks */}
      <group ref={cloudsRef}>
        {clouds.map(([x, y, z, s], i) => (
          <group key={i} position={[x, y + 0.5, z]} scale={s}>
            <mesh>
              <sphereGeometry args={[0.72, 14, 14]} />
              <meshStandardMaterial color="#f8fafc" roughness={0.95} />
            </mesh>
            <mesh position={[0.56, -0.1, 0]}>
              <sphereGeometry args={[0.52, 12, 12]} />
              <meshStandardMaterial color="#e2e8f0" roughness={0.95} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Hero Following Airplane */}
      <group ref={jetRef} position={[0, 1.6, 0]}>
        <ModelAsset
          url={MODEL_REGISTRY.airplane}
          scale={1.35}
          fallback={<ProceduralAirplane scale={1.35} rotation={[0, -0.18, 0.08]} />}
        />
      </group>
      <Sparkles count={45} scale={[12, 6, 8]} size={2.2} color="#fde68a" />
    </group>
  );
};

export default FlightScene;

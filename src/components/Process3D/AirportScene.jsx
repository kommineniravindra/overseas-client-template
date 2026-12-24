import { useMemo, useRef } from "react";
import { useFrame, useLoader } from "@react-three/fiber";
import * as THREE from "three";
import { MODEL_REGISTRY, ZONE_Z } from "./sceneData";
import { createSignTexture } from "./textures";
import ModelAsset from "./ModelAsset";
import PersonFigure from "./PersonFigure";

/* Painted International Airport Tarmac & Runway Canvas Texture */
function createRunwayTexture() {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 512;
  const ctx = c.getContext("2d");

  // Dark asphalt base
  ctx.fillStyle = "#1f2937";
  ctx.fillRect(0, 0, 1024, 512);

  // Subtle asphalt grain
  for (let i = 0; i < 4500; i++) {
    const shade = 28 + Math.floor(Math.random() * 20);
    ctx.fillStyle = `rgb(${shade}, ${shade + 6}, ${shade + 14})`;
    ctx.fillRect(Math.random() * 1024, Math.random() * 512, 2, 2);
  }

  // Apron safety border line (near terminal)
  ctx.fillStyle = "#facc15";
  ctx.fillRect(0, 140, 1024, 6);

  // Runway white edge lines
  ctx.fillStyle = "#e2e8f0";
  ctx.fillRect(0, 210, 1024, 8);
  ctx.fillRect(0, 444, 1024, 8);

  // Runway threshold piano-key bars (left)
  for (let y = 232; y <= 416; y += 30) {
    ctx.fillRect(28, y, 56, 16);
  }

  // Centerline dashes
  ctx.fillStyle = "#f8fafc";
  for (let x = 128; x < 990; x += 96) {
    ctx.fillRect(x, 324, 52, 10);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/* Sleek Realistic White Commercial Airliner with Thin Livery Stripes & Brand Tail Emblem */
export const ProceduralAirplane = ({ position = [0, 0, 0], rotation = [0, 0, 0], scale = 1 }) => {
  const f1 = useRef();
  const f2 = useRef();
  const beaconRef = useRef();
  const emblemTex = useLoader(THREE.TextureLoader, "/favicon.png");

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (f1.current) f1.current.rotation.z = t * 20;
    if (f2.current) f2.current.rotation.z = -t * 20;
    if (beaconRef.current) {
      beaconRef.current.material.emissiveIntensity = Math.sin(t * 7) > 0.6 ? 2.4 : 0.25;
    }
  });

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Clean Pearl-White Fuselage */}
      <mesh rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow>
        <capsuleGeometry args={[0.28, 2.9, 16, 28]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.18} metalness={0.35} />
      </mesh>

      {/* Thin Royal-Blue & Orange Side Cheatline Stripes */}
      {[-0.278, 0.278].map((sz) => (
        <group key={sz}>
          <mesh position={[-0.08, -0.02, sz]}>
            <boxGeometry args={[2.7, 0.042, 0.015]} />
            <meshStandardMaterial color="#0a3e97" roughness={0.28} />
          </mesh>
          <mesh position={[-0.08, -0.068, sz]}>
            <boxGeometry args={[2.6, 0.028, 0.015]} />
            <meshStandardMaterial color="#f46d0a" roughness={0.28} />
          </mesh>
        </group>
      ))}

      {/* Dark Glass Cockpit Windshield */}
      <mesh position={[1.38, 0.13, 0]} rotation={[0, 0, -0.46]}>
        <boxGeometry args={[0.28, 0.12, 0.34]} />
        <meshPhysicalMaterial
          color="#071b3d"
          roughness={0.06}
          metalness={0.8}
          clearcoat={1}
        />
      </mesh>

      {/* Illuminated Passenger Windows */}
      {[-1.05, -0.82, -0.59, -0.36, -0.13, 0.1, 0.33, 0.56, 0.79, 1.0].map((wx) => (
        <group key={wx}>
          <mesh position={[wx, 0.09, 0.272]}>
            <boxGeometry args={[0.09, 0.062, 0.016]} />
            <meshStandardMaterial color="#0f2b66" emissive="#93c5fd" emissiveIntensity={0.65} />
          </mesh>
          <mesh position={[wx, 0.09, -0.272]}>
            <boxGeometry args={[0.09, 0.062, 0.016]} />
            <meshStandardMaterial color="#0f2b66" emissive="#93c5fd" emissiveIntensity={0.65} />
          </mesh>
        </group>
      ))}

      {/* Belly Fairing */}
      <mesh position={[0.05, -0.2, 0]} rotation={[0, 0, Math.PI / 2]}>
        <capsuleGeometry args={[0.16, 1.15, 8, 16]} />
        <meshStandardMaterial color="#dbeafe" roughness={0.3} metalness={0.35} />
      </mesh>

      {/* Swept Main Wings */}
      <mesh position={[0.04, -0.08, 1.32]} rotation={[0.04, -0.35, 0]} castShadow>
        <boxGeometry args={[0.72, 0.055, 2.45]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.22} metalness={0.5} />
      </mesh>
      <mesh position={[0.04, -0.08, -1.32]} rotation={[-0.04, 0.35, 0]} castShadow>
        <boxGeometry args={[0.72, 0.055, 2.45]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.22} metalness={0.5} />
      </mesh>

      {/* Sleek Orange Winglets */}
      <mesh position={[-0.4, 0.16, 2.5]} rotation={[0.16, -0.24, 0.25]}>
        <boxGeometry args={[0.24, 0.44, 0.04]} />
        <meshStandardMaterial color="#f46d0a" roughness={0.25} />
      </mesh>
      <mesh position={[-0.4, 0.16, -2.5]} rotation={[-0.16, 0.24, 0.25]}>
        <boxGeometry args={[0.24, 0.44, 0.04]} />
        <meshStandardMaterial color="#f46d0a" roughness={0.25} />
      </mesh>

      {/* Twin Under-Wing Turbofan Engines */}
      {[0.88, -0.88].map((ez, i) => (
        <group key={ez} position={[0.18, -0.26, ez]}>
          {/* Pylon */}
          <mesh position={[0, 0.14, 0]}>
            <boxGeometry args={[0.38, 0.16, 0.08]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.5} />
          </mesh>
          {/* Engine Cowling */}
          <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.155, 0.135, 0.62, 20]} />
            <meshStandardMaterial color="#0a3e97" metalness={0.58} roughness={0.24} />
          </mesh>
          {/* Metallic Intake Lip */}
          <mesh position={[0.31, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[0.145, 0.02, 10, 20]} />
            <meshStandardMaterial color="#e2e8f0" metalness={0.9} roughness={0.18} />
          </mesh>
          {/* Spinning Fan */}
          <mesh ref={i === 0 ? f1 : f2} position={[0.29, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.12, 0.12, 0.03, 12]} />
            <meshStandardMaterial color="#1e293b" metalness={0.85} />
          </mesh>
        </group>
      ))}

      {/* Vertical Tail Fin with Real Brand Favicon Emblem */}
      <group position={[-1.4, 0.6, 0]} rotation={[0, 0, 0.34]}>
        <mesh castShadow>
          <boxGeometry args={[0.68, 1.05, 0.06]} />
          <meshStandardMaterial color="#0a3e97" roughness={0.25} metalness={0.3} />
        </mesh>
        <mesh position={[-0.24, 0, 0]}>
          <boxGeometry args={[0.18, 1.04, 0.065]} />
          <meshStandardMaterial color="#f46d0a" roughness={0.25} />
        </mesh>
        {/* Brand Emblem on both tail sides */}
        <mesh position={[0.04, 0.08, 0.036]}>
          <planeGeometry args={[0.42, 0.42]} />
          <meshBasicMaterial map={emblemTex} transparent />
        </mesh>
        <mesh position={[0.04, 0.08, -0.036]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[0.42, 0.42]} />
          <meshBasicMaterial map={emblemTex} transparent />
        </mesh>
      </group>

      {/* Horizontal Stabilizers */}
      <mesh position={[-1.45, 0.04, 0.64]} rotation={[0, -0.36, 0]}>
        <boxGeometry args={[0.42, 0.042, 1.06]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.22} metalness={0.45} />
      </mesh>
      <mesh position={[-1.45, 0.04, -0.64]} rotation={[0, 0.36, 0]}>
        <boxGeometry args={[0.42, 0.042, 1.06]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.22} metalness={0.45} />
      </mesh>

      {/* Navigation & Strobe Lights */}
      <mesh position={[-0.4, 0.02, 2.54]}>
        <sphereGeometry args={[0.045, 8, 8]} />
        <meshBasicMaterial color="#22c55e" />
      </mesh>
      <mesh position={[-0.4, 0.02, -2.54]}>
        <sphereGeometry args={[0.045, 8, 8]} />
        <meshBasicMaterial color="#ef4444" />
      </mesh>
      <mesh ref={beaconRef} position={[0, 0.31, 0]}>
        <sphereGeometry args={[0.04, 8, 8]} />
        <meshStandardMaterial color="#f97316" emissive="#fb923c" emissiveIntensity={1.8} />
      </mesh>
    </group>
  );
};

/* Architectural International Airport Terminal with Curved Roof, ATC Tower, Jet Bridge & Real Logos */
const ProceduralAirport = () => {
  const jetRef = useRef();
  const towerBeacon = useRef();

  const logoTex = useLoader(THREE.TextureLoader, "/logo.png");
  const emblemTex = useLoader(THREE.TextureLoader, "/favicon.png");
  const runwayTex = useMemo(() => createRunwayTexture(), []);
  const boardTex = useMemo(
    () =>
      createSignTexture(
        "INTERNATIONAL DEPARTURES",
        "CHECK-IN • GATE A12 • BOARDING NOW",
        "#07224d",
        "#f46d0a"
      ),
    []
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const p = (t % 7) / 7;
    if (jetRef.current) {
      // Smooth takeoff glide along runway
      jetRef.current.position.x = -4.2 + p * 11.0;
      const lift = p > 0.5 ? (p - 0.5) * 2 : 0;
      jetRef.current.position.y = 0.72 + lift * lift * 2.8;
      jetRef.current.rotation.z = lift * 0.24;
    }
    if (towerBeacon.current) {
      towerBeacon.current.material.emissiveIntensity = Math.sin(t * 4.5) > 0.4 ? 2.6 : 0.2;
    }
  });

  return (
    <group>
      {/* Painted Asphalt Apron & Runway */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[20, 11.5]} />
        <meshStandardMaterial map={runwayTex} roughness={0.86} />
      </mesh>

      {/* Main Architectural Terminal Building */}
      <group position={[0.4, 0, -3.5]}>
        {/* Interior warm glowing backing */}
        <mesh position={[0, 1.5, -1.1]}>
          <boxGeometry args={[9.6, 2.8, 0.2]} />
          <meshStandardMaterial
            color="#fef3c7"
            emissive="#fed7aa"
            emissiveIntensity={0.35}
            roughness={0.8}
          />
        </mesh>

        {/* Glass Curtain Wall Facade */}
        <mesh position={[0, 1.55, 0.1]} receiveShadow>
          <boxGeometry args={[9.8, 3.0, 0.16]} />
          <meshPhysicalMaterial
            color="#93c5fd"
            transparent
            opacity={0.46}
            roughness={0.08}
            metalness={0.25}
            clearcoat={1}
          />
        </mesh>

        {/* Steel Vertical Mullions & Roof Columns */}
        {[-4.6, -3.1, -1.55, 0, 1.55, 3.1, 4.6].map((mx) => (
          <mesh key={mx} position={[mx, 1.6, 0.22]} castShadow>
            <boxGeometry args={[0.14, 3.2, 0.18]} />
            <meshStandardMaterial color="#1e293b" metalness={0.78} roughness={0.28} />
          </mesh>
        ))}

        {/* Horizontal Floor Divider Beam */}
        <mesh position={[0, 1.55, 0.24]}>
          <boxGeometry args={[9.9, 0.12, 0.18]} />
          <meshStandardMaterial color="#334155" metalness={0.7} roughness={0.3} />
        </mesh>

        {/* Sweeping Curved Wing Roof */}
        <mesh position={[0, 3.4, 0.35]} rotation={[0.08, 0, 0]} castShadow>
          <boxGeometry args={[11.2, 0.24, 3.4]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.25} metalness={0.38} />
        </mesh>
        {/* Glowing Roof Edge Trim */}
        <mesh position={[0, 3.42, 2.02]}>
          <boxGeometry args={[11.2, 0.1, 0.08]} />
          <meshStandardMaterial color="#f46d0a" emissive="#f46d0a" emissiveIntensity={1.1} />
        </mesh>

        {/* Crisp White Illuminated Logo Signage Box using real /logo.png */}
        <mesh position={[0, 4.02, 0.95]} castShadow>
          <boxGeometry args={[4.4, 1.05, 0.16]} />
          <meshStandardMaterial color="#ffffff" roughness={0.25} />
        </mesh>
        <mesh position={[0, 4.02, 1.045]}>
          <planeGeometry args={[3.95, 0.9]} />
          <meshBasicMaterial map={logoTex} transparent />
        </mesh>

        {/* Departures LED Flight Board */}
        <mesh position={[0, 2.7, 0.34]}>
          <boxGeometry args={[5.8, 0.85, 0.1]} />
          <meshStandardMaterial map={boardTex} emissiveMap={boardTex} emissive="#ffffff" emissiveIntensity={0.36} />
        </mesh>

        {/* Check-in Gate Doors */}
        {[-2.3, 0, 2.3].map((gx) => (
          <mesh key={gx} position={[gx, 0.78, 0.19]}>
            <boxGeometry args={[1.15, 1.56, 0.06]} />
            <meshStandardMaterial color="#07224d" metalness={0.55} roughness={0.25} />
          </mesh>
        ))}

        {/* Glass Passenger Jet Bridge extending from Gate A12 */}
        <group position={[-3.6, 1.35, 1.25]} rotation={[0, 0.42, 0]}>
          <mesh castShadow>
            <boxGeometry args={[0.92, 0.92, 2.2]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.45} roughness={0.3} />
          </mesh>
          <mesh position={[0, 0.08, 0]}>
            <boxGeometry args={[0.96, 0.46, 1.75]} />
            <meshPhysicalMaterial color="#7dd3fc" transparent opacity={0.5} roughness={0.1} />
          </mesh>
          <mesh position={[0, -0.82, 0.65]}>
            <cylinderGeometry args={[0.09, 0.12, 0.95, 10]} />
            <meshStandardMaterial color="#475569" metalness={0.7} />
          </mesh>
        </group>

        {/* Air Traffic Control Tower (Right side) */}
        <group position={[6.5, 0, -0.4]}>
          {/* Tapered concrete shaft */}
          <mesh position={[0, 2.6, 0]} castShadow>
            <cylinderGeometry args={[0.56, 0.82, 5.2, 16]} />
            <meshStandardMaterial color="#e2e8f0" roughness={0.55} />
          </mesh>
          {/* Brand Emblem Plaque on Tower */}
          <mesh position={[0, 3.2, 0.72]}>
            <planeGeometry args={[0.85, 0.85]} />
            <meshBasicMaterial map={emblemTex} transparent />
          </mesh>
          {/* Observation Deck Base */}
          <mesh position={[0, 5.2, 0]}>
            <cylinderGeometry args={[1.05, 0.65, 0.55, 16]} />
            <meshStandardMaterial color="#07224d" metalness={0.5} roughness={0.3} />
          </mesh>
          {/* Wrap-around Angled Glass Control Cab */}
          <mesh position={[0, 5.8, 0]}>
            <cylinderGeometry args={[1.22, 0.98, 0.85, 16]} />
            <meshPhysicalMaterial
              color="#7dd3fc"
              emissive="#38bdf8"
              emissiveIntensity={0.45}
              transparent
              opacity={0.78}
              roughness={0.08}
              clearcoat={1}
            />
          </mesh>
          {/* Tower Roof & Blinking Red Beacon */}
          <mesh position={[0, 6.32, 0]}>
            <cylinderGeometry args={[1.3, 1.24, 0.2, 16]} />
            <meshStandardMaterial color="#1e293b" metalness={0.7} />
          </mesh>
          <mesh position={[0, 6.95, 0]}>
            <cylinderGeometry args={[0.03, 0.05, 1.2, 8]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.85} />
          </mesh>
          <mesh ref={towerBeacon} position={[0, 7.58, 0]}>
            <sphereGeometry args={[0.11, 10, 10]} />
            <meshStandardMaterial color="#ef4444" emissive="#ef4444" emissiveIntensity={2.0} />
          </mesh>
        </group>
      </group>

      {/* Apron & Runway Edge Lights */}
      {[-7.5, -5.0, -2.5, 0, 2.5, 5.0, 7.5].map((lx, i) => (
        <group key={lx}>
          <mesh position={[lx, 0.06, 0.65]}>
            <sphereGeometry args={[0.07, 10, 10]} />
            <meshStandardMaterial
              color={i % 2 === 0 ? "#38bdf8" : "#f46d0a"}
              emissive={i % 2 === 0 ? "#38bdf8" : "#f46d0a"}
              emissiveIntensity={1.6}
            />
          </mesh>
          <mesh position={[lx, 0.06, 3.65]}>
            <sphereGeometry args={[0.07, 10, 10]} />
            <meshStandardMaterial
              color="#38bdf8"
              emissive="#38bdf8"
              emissiveIntensity={1.4}
            />
          </mesh>
        </group>
      ))}

      {/* Student with Rolling Suitcase */}
      <PersonFigure
        position={[2.6, 0, -1.1]}
        rotation={[0, -0.45, 0]}
        withBackpack
        withSuitcase
        gesture="walk"
      />

      {/* Sleek Commercial Airplane Taking Off on Runway */}
      <group ref={jetRef} position={[-2.2, 0.72, 2.25]}>
        <ModelAsset
          url={MODEL_REGISTRY.airplane}
          scale={1.0}
          fallback={<ProceduralAirplane scale={1.0} />}
        />
      </group>

      {/* Warm Terminal Floodlight */}
      <pointLight position={[0.4, 4.8, -0.8]} intensity={2.0} color="#fff7ed" distance={16} />
    </group>
  );
};

const AirportScene = () => (
  <group position={[0, 0, ZONE_Z.airport]}>
    <ModelAsset url={MODEL_REGISTRY.airport} fallback={<ProceduralAirport />} />
  </group>
);

export default AirportScene;

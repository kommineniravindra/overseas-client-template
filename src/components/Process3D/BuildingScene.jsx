import { useMemo, useRef } from "react";
import { useFrame, useLoader } from "@react-three/fiber";
import * as THREE from "three";
import { MODEL_REGISTRY, ZONE_Z } from "./sceneData";
import ModelAsset from "./ModelAsset";
import PersonFigure from "./PersonFigure";

/* Multi-lane city avenue texture with dashed lanes & zebra crosswalk */
function createStreetTexture() {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 512;
  const ctx = c.getContext("2d");

  ctx.fillStyle = "#1f2937";
  ctx.fillRect(0, 0, 1024, 512);

  // Subtle asphalt grain
  for (let i = 0; i < 6000; i++) {
    const shade = 26 + Math.floor(Math.random() * 20);
    ctx.fillStyle = `rgb(${shade}, ${shade + 5}, ${shade + 12})`;
    ctx.fillRect(Math.random() * 1024, Math.random() * 512, 2, 2);
  }

  // Outer white road borders
  ctx.fillStyle = "rgba(241, 245, 249, 0.85)";
  ctx.fillRect(0, 16, 1024, 8);
  ctx.fillRect(0, 488, 1024, 8);

  // Double yellow median line
  ctx.fillStyle = "#facc15";
  ctx.fillRect(0, 246, 1024, 6);
  ctx.fillRect(0, 260, 1024, 6);

  // Dashed lane lines (both directions)
  ctx.fillStyle = "rgba(248, 250, 252, 0.8)";
  for (let x = 20; x < 1024; x += 92) {
    ctx.fillRect(x, 128, 46, 6);
    ctx.fillRect(x, 376, 46, 6);
  }

  // Zebra crosswalk in front of office entrance
  ctx.fillStyle = "rgba(255, 255, 255, 0.86)";
  for (let y = 38; y <= 452; y += 44) {
    ctx.fillRect(468, y, 88, 22);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/* Detailed 3D Car (sedan / SUV) */
const CarModel = ({ color = "#ef4444", position = [0, 0, 0], dir = 1 }) => {
  const wRefs = useRef([]);
  useFrame((state) => {
    const r = state.clock.elapsedTime * 7 * dir;
    wRefs.current.forEach((w) => {
      if (w) w.rotation.z = -r;
    });
  });

  return (
    <group position={position} rotation={[0, dir === 1 ? 0 : Math.PI, 0]}>
      {/* Lower Body */}
      <mesh position={[0, 0.42, 0]} castShadow>
        <boxGeometry args={[2.55, 0.48, 1.18]} />
        <meshPhysicalMaterial color={color} metalness={0.55} roughness={0.22} clearcoat={0.9} />
      </mesh>
      {/* Glass Cabin */}
      <mesh position={[-0.12, 0.82, 0]} castShadow>
        <boxGeometry args={[1.38, 0.42, 1.06]} />
        <meshPhysicalMaterial color="#1e293b" metalness={0.65} roughness={0.12} clearcoat={1} />
      </mesh>
      {/* Side Roof Trim */}
      <mesh position={[-0.12, 1.05, 0]}>
        <boxGeometry args={[1.26, 0.06, 1.04]} />
        <meshPhysicalMaterial color={color} metalness={0.55} roughness={0.22} />
      </mesh>
      {/* Headlights (+X front) */}
      {[-0.38, 0.38].map((hz) => (
        <mesh key={hz} position={[1.29, 0.45, hz]}>
          <boxGeometry args={[0.04, 0.14, 0.24]} />
          <meshStandardMaterial color="#fef08a" emissive="#fef08a" emissiveIntensity={2.2} />
        </mesh>
      ))}
      {/* Tail lights (-X rear) */}
      {[-0.38, 0.38].map((tz) => (
        <mesh key={tz} position={[-1.29, 0.45, tz]}>
          <boxGeometry args={[0.04, 0.12, 0.24]} />
          <meshStandardMaterial color="#ef4444" emissive="#ef4444" emissiveIntensity={1.8} />
        </mesh>
      ))}
      {/* Wheels */}
      {[
        [0.82, 0.6],
        [0.82, -0.6],
        [-0.82, 0.6],
        [-0.82, -0.6],
      ].map(([wx, wz], i) => (
        <group key={i} position={[wx, 0.22, wz]}>
          <mesh
            ref={(el) => {
              wRefs.current[i] = el;
            }}
            rotation={[Math.PI / 2, 0, 0]}
          >
            <cylinderGeometry args={[0.23, 0.23, 0.16, 16]} />
            <meshStandardMaterial color="#0f172a" roughness={0.85} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, wz > 0 ? 0.085 : -0.085]}>
            <cylinderGeometry args={[0.11, 0.11, 0.02, 12]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.85} roughness={0.2} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

/* Realistic Modern City Transit Bus */
const BusModel = ({ position = [0, 0, 0], dir = -1 }) => {
  const wRefs = useRef([]);
  useFrame((state) => {
    const r = state.clock.elapsedTime * 5.2 * dir;
    wRefs.current.forEach((w) => {
      if (w) w.rotation.z = -r;
    });
  });

  return (
    <group position={position} rotation={[0, dir === 1 ? 0 : Math.PI, 0]}>
      {/* Main Body */}
      <mesh position={[0, 1.08, 0]} castShadow>
        <boxGeometry args={[5.4, 1.72, 1.65]} />
        <meshStandardMaterial color="#0a3e97" metalness={0.35} roughness={0.3} />
      </mesh>
      {/* White Upper Roof & Orange Accent Stripe */}
      <mesh position={[0, 1.98, 0]}>
        <boxGeometry args={[5.42, 0.14, 1.66]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.25} />
      </mesh>
      <mesh position={[0, 0.62, 0]}>
        <boxGeometry args={[5.44, 0.24, 1.68]} />
        <meshStandardMaterial color="#f46d0a" roughness={0.3} />
      </mesh>
      {/* Panoramic Tinted Windows */}
      {[-1.85, -0.9, 0.05, 1.0, 1.95].map((wx) => (
        <group key={wx}>
          <mesh position={[wx, 1.32, 0.84]}>
            <boxGeometry args={[0.78, 0.66, 0.02]} />
            <meshStandardMaterial color="#bae6fd" emissive="#e0f2fe" emissiveIntensity={0.45} roughness={0.08} />
          </mesh>
          <mesh position={[wx, 1.32, -0.84]}>
            <boxGeometry args={[0.78, 0.66, 0.02]} />
            <meshStandardMaterial color="#bae6fd" emissive="#e0f2fe" emissiveIntensity={0.45} roughness={0.08} />
          </mesh>
        </group>
      ))}
      {/* Front Windshield & LED Route Header */}
      <mesh position={[2.72, 1.24, 0]}>
        <boxGeometry args={[0.04, 1.0, 1.48]} />
        <meshPhysicalMaterial color="#071b3d" roughness={0.06} metalness={0.75} clearcoat={1} />
      </mesh>
      <mesh position={[2.73, 1.82, 0]}>
        <boxGeometry args={[0.04, 0.16, 1.1]} />
        <meshStandardMaterial color="#f59e0b" emissive="#fbbf24" emissiveIntensity={1.6} />
      </mesh>
      {/* Headlights & Rear Lights */}
      {[-0.58, 0.58].map((lz) => (
        <group key={lz}>
          <mesh position={[2.72, 0.44, lz]}>
            <boxGeometry args={[0.04, 0.16, 0.24]} />
            <meshStandardMaterial color="#fef08a" emissive="#fef08a" emissiveIntensity={2.2} />
          </mesh>
          <mesh position={[-2.72, 0.48, lz]}>
            <boxGeometry args={[0.04, 0.22, 0.22]} />
            <meshStandardMaterial color="#ef4444" emissive="#ef4444" emissiveIntensity={1.8} />
          </mesh>
        </group>
      ))}
      {/* Wheels */}
      {[
        [1.75, 0.84],
        [1.75, -0.84],
        [-1.65, 0.84],
        [-1.65, -0.84],
      ].map(([wx, wz], i) => (
        <mesh
          key={i}
          ref={(el) => {
            wRefs.current[i] = el;
          }}
          position={[wx, 0.3, wz]}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <cylinderGeometry args={[0.31, 0.31, 0.22, 16]} />
          <meshStandardMaterial color="#0f172a" roughness={0.88} />
        </mesh>
      ))}
    </group>
  );
};

/* Layered architectural tree (natural clustered foliage) */
const LushTree = ({ position = [0, 0, 0] }) => (
  <group position={position}>
    <mesh position={[0, 0.85, 0]} castShadow>
      <cylinderGeometry args={[0.1, 0.16, 1.7, 10]} />
      <meshStandardMaterial color="#5c3a21" roughness={0.92} />
    </mesh>
    <mesh position={[0, 2.1, 0]} castShadow>
      <dodecahedronGeometry args={[0.78, 1]} />
      <meshStandardMaterial color="#15803d" roughness={0.85} />
    </mesh>
    <mesh position={[0.42, 1.85, 0.15]} castShadow>
      <dodecahedronGeometry args={[0.56, 1]} />
      <meshStandardMaterial color="#16a34a" roughness={0.85} />
    </mesh>
    <mesh position={[-0.38, 1.9, -0.18]} castShadow>
      <dodecahedronGeometry args={[0.52, 1]} />
      <meshStandardMaterial color="#166534" roughness={0.85} />
    </mesh>
  </group>
);

/* Modern Warm Streetlamp */
const StreetLamp = ({ position = [0, 0, 0] }) => (
  <group position={position}>
    <mesh position={[0, 2.15, 0]} castShadow>
      <cylinderGeometry args={[0.055, 0.085, 4.3, 10]} />
      <meshStandardMaterial color="#1e293b" metalness={0.78} roughness={0.3} />
    </mesh>
    <mesh position={[0, 4.32, 0.35]}>
      <boxGeometry args={[0.16, 0.09, 0.78]} />
      <meshStandardMaterial color="#334155" metalness={0.8} roughness={0.25} />
    </mesh>
    <mesh position={[0, 4.26, 0.62]}>
      <boxGeometry args={[0.22, 0.04, 0.28]} />
      <meshStandardMaterial color="#fef08a" emissive="#fde68a" emissiveIntensity={2.4} />
    </mesh>
  </group>
);

const ProceduralBuilding = ({ progressRef }) => {
  const leftDoor = useRef();
  const rightDoor = useRef();
  const car1 = useRef();
  const car2 = useRef();
  const busRef = useRef();
  const walker = useRef();

  const streetTex = useMemo(() => createStreetTexture(), []);
  const logoTex = useLoader(THREE.TextureLoader, "/logo.png");
  const emblemTex = useLoader(THREE.TextureLoader, "/favicon.png");

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const p = progressRef?.current ?? 0;

    // Auto-open glass sliding doors as camera enters Scene 1 -> 2
    const open = Math.max(0, Math.min(1, (p - 0.03) / 0.055));
    if (leftDoor.current) leftDoor.current.position.x = -0.92 - open * 1.15;
    if (rightDoor.current) rightDoor.current.position.x = 0.92 + open * 1.15;

    // Animated traffic smoothly crossing both directions
    if (car1.current) car1.current.position.x = -18 + ((t * 3.8) % 36);
    if (car2.current) car2.current.position.x = 18 - ((t * 4.6 + 8) % 36);
    if (busRef.current) busRef.current.position.x = 20 - ((t * 2.9 + 2) % 40);

    // Student gently walking on pavement toward entrance
    if (walker.current) {
      walker.current.position.z = 3.8 - Math.sin((t * 0.45) % Math.PI) * 1.05;
    }
  });

  return (
    <group>
      {/* Distant Ground Base */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.04, 2]} receiveShadow>
        <planeGeometry args={[52, 32]} />
        <meshStandardMaterial color="#0f172a" roughness={0.95} />
      </mesh>

      {/* Multi-Lane City Road with Crosswalk */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.0, 8.6]} receiveShadow>
        <planeGeometry args={[38, 8.8]} />
        <meshStandardMaterial map={streetTex} roughness={0.86} />
      </mesh>

      {/* Wide Sidewalk Plaza & Curb */}
      <mesh position={[0, 0.08, 1.5]} receiveShadow>
        <boxGeometry args={[38, 0.16, 6.2]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.78} />
      </mesh>

      {/* ===================================================
          COMPLETE 1-FLOOR (GROUND + 1ST) ALL-GLASS BUILDING
          =================================================== */}
      <group position={[0, 0.16, -2.0]}>
        {/* Concrete Structural Slab Base */}
        <mesh position={[0, 0.12, 0]} receiveShadow>
          <boxGeometry args={[14.2, 0.24, 5.4]} />
          <meshStandardMaterial color="#334155" roughness={0.6} />
        </mesh>

        {/* Warm Sunlit Interior Core visible right through the glass! */}
        <mesh position={[0, 3.05, -2.2]} receiveShadow>
          <boxGeometry args={[13.2, 5.7, 0.3]} />
          <meshStandardMaterial
            color="#fef9ee"
            emissive="#fde68a"
            emissiveIntensity={0.22}
            roughness={0.82}
          />
        </mesh>
        {/* Warm Interior Ceiling Lights on Ground & 1st Floor */}
        <mesh position={[0, 2.75, -0.8]}>
          <boxGeometry args={[12.8, 0.18, 2.4]} />
          <meshStandardMaterial color="#e2e8f0" roughness={0.45} />
        </mesh>
        <mesh position={[0, 2.64, -0.3]}>
          <boxGeometry args={[9.4, 0.04, 0.32]} />
          <meshStandardMaterial color="#fef9c3" emissive="#fef08a" emissiveIntensity={1.8} />
        </mesh>
        <mesh position={[0, 5.56, -0.3]}>
          <boxGeometry args={[9.4, 0.04, 0.32]} />
          <meshStandardMaterial color="#fef9c3" emissive="#fef08a" emissiveIntensity={1.6} />
        </mesh>

        {/* Subtle Interior Desks visible through glass */}
        {[-3.8, 0, 3.8].map((dx) => (
          <group key={dx}>
            <mesh position={[dx, 0.65, -0.9]}>
              <boxGeometry args={[1.8, 0.75, 0.75]} />
              <meshStandardMaterial color="#7c4a21" roughness={0.5} />
            </mesh>
            <mesh position={[dx, 3.45, -0.9]}>
              <boxGeometry args={[1.8, 0.75, 0.75]} />
              <meshStandardMaterial color="#0a3e97" roughness={0.5} />
            </mesh>
          </group>
        ))}

        {/* ALL-GLASS Curtain Wall — Front (Upper 1st Floor & Flanking Ground Wings) */}
        <mesh position={[0, 4.35, 1.45]}>
          <boxGeometry args={[13.4, 2.85, 0.08]} />
          <meshPhysicalMaterial
            color="#93c5fd"
            transparent
            opacity={0.42}
            roughness={0.05}
            metalness={0.22}
            clearcoat={1}
            reflectivity={0.95}
          />
        </mesh>
        {[-4.35, 4.35].map((gx) => (
          <mesh key={gx} position={[gx, 1.5, 1.45]}>
            <boxGeometry args={[4.7, 2.65, 0.08]} />
            <meshPhysicalMaterial
              color="#93c5fd"
              transparent
              opacity={0.38}
              roughness={0.05}
              metalness={0.22}
              clearcoat={1}
            />
          </mesh>
        ))}

        {/* ALL-GLASS Side Walls */}
        {[-6.7, 6.7].map((sx) => (
          <mesh key={sx} position={[sx, 3.05, -0.4]}>
            <boxGeometry args={[0.08, 5.75, 3.8]} />
            <meshPhysicalMaterial
              color="#93c5fd"
              transparent
              opacity={0.42}
              roughness={0.06}
              metalness={0.25}
              clearcoat={1}
            />
          </mesh>
        ))}

        {/* Sleek Thin Brushed-Aluminum Vertical Mullions */}
        {[-6.7, -4.45, -2.1, 2.1, 4.45, 6.7].map((mx) => (
          <mesh key={mx} position={[mx, 3.05, 1.48]} castShadow>
            <boxGeometry args={[0.1, 5.85, 0.14]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.85} roughness={0.2} />
          </mesh>
        ))}
        {/* Mid Floor Slab Band (separates Ground & 1st Floor cleanly) */}
        <mesh position={[0, 2.9, 0.15]} castShadow>
          <boxGeometry args={[13.9, 0.28, 3.2]} />
          <meshStandardMaterial color="#f1f5f9" roughness={0.32} metalness={0.25} />
        </mesh>

        {/* Sleek Cantilevered Flat Roof Overhang + Warm Wood Soffit + Glowing Orange Edge */}
        <mesh position={[0, 5.98, 0.45]} castShadow>
          <boxGeometry args={[15.0, 0.34, 4.6]} />
          <meshStandardMaterial color="#07224d" metalness={0.45} roughness={0.28} />
        </mesh>
        <mesh position={[0, 5.78, 0.45]}>
          <boxGeometry args={[14.8, 0.08, 4.4]} />
          <meshStandardMaterial color="#8c5425" roughness={0.55} />
        </mesh>
        <mesh position={[0, 5.96, 2.78]}>
          <boxGeometry args={[15.0, 0.1, 0.08]} />
          <meshStandardMaterial color="#f46d0a" emissive="#f46d0a" emissiveIntensity={1.45} />
        </mesh>

        {/* Entrance Glass Canopy */}
        <mesh position={[0, 2.86, 2.25]} castShadow>
          <boxGeometry args={[4.8, 0.14, 1.9]} />
          <meshStandardMaterial color="#07224d" metalness={0.55} roughness={0.25} />
        </mesh>

        {/* Auto-Opening Frameless Glass Sliding Doors */}
        <mesh ref={leftDoor} position={[-0.92, 1.4, 1.46]}>
          <boxGeometry args={[1.82, 2.65, 0.06]} />
          <meshPhysicalMaterial
            color="#e0f2fe"
            transparent
            opacity={0.44}
            roughness={0.04}
            clearcoat={1}
          />
        </mesh>
        <mesh ref={rightDoor} position={[0.92, 1.4, 1.46]}>
          <boxGeometry args={[1.82, 2.65, 0.06]} />
          <meshPhysicalMaterial
            color="#e0f2fe"
            transparent
            opacity={0.44}
            roughness={0.04}
            clearcoat={1}
          />
        </mesh>

        {/* Illuminated Main Brand Logo Sign (/logo.png) */}
        <mesh position={[0, 6.72, 2.55]} castShadow>
          <boxGeometry args={[5.8, 1.25, 0.18]} />
          <meshStandardMaterial color="#ffffff" roughness={0.2} />
        </mesh>
        <mesh position={[0, 6.72, 2.655]}>
          <planeGeometry args={[5.25, 1.08]} />
          <meshBasicMaterial map={logoTex} transparent />
        </mesh>

        {/* Side Blade Emblem Sign (/favicon.png) */}
        <mesh position={[7.05, 4.35, 1.48]}>
          <boxGeometry args={[0.14, 1.15, 1.15]} />
          <meshStandardMaterial color="#ffffff" roughness={0.25} />
        </mesh>
        <mesh position={[7.14, 4.35, 1.48]} rotation={[0, Math.PI / 2, 0]}>
          <planeGeometry args={[0.95, 0.95]} />
          <meshBasicMaterial map={emblemTex} transparent />
        </mesh>

        {/* Entrance Planter Hedges */}
        {[-3.4, 3.4].map((px) => (
          <group key={px} position={[px, 0, 2.2]}>
            <mesh position={[0, 0.25, 0]} castShadow>
              <boxGeometry args={[2.1, 0.5, 0.65]} />
              <meshStandardMaterial color="#334155" roughness={0.6} />
            </mesh>
            <mesh position={[0, 0.6, 0]} castShadow>
              <boxGeometry args={[1.95, 0.34, 0.5]} />
              <meshStandardMaterial color="#15803d" roughness={0.85} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Lush Street Trees */}
      <LushTree position={[-9.2, 0.16, 2.1]} />
      <LushTree position={[-12.6, 0.16, 1.8]} />
      <LushTree position={[9.2, 0.16, 2.1]} />
      <LushTree position={[12.6, 0.16, 1.8]} />

      {/* Warm Glowing Modern Streetlamps */}
      <StreetLamp position={[-6.8, 0.16, 3.9]} />
      <StreetLamp position={[6.8, 0.16, 3.9]} />

      {/* Subtle Distant Background City Skyline */}
      {[
        [-14.5, 5.2, -9, 4.8, 10.4],
        [14.5, 6.1, -9, 5.2, 12.2],
        [-21, 4.0, -11, 5.6, 8.0],
        [21, 4.6, -11, 5.2, 9.2],
      ].map(([x, y, z, w, h], i) => (
        <mesh key={i} position={[x, y, z]}>
          <boxGeometry args={[w, h, 4.2]} />
          <meshStandardMaterial color="#1e293b" roughness={0.75} metalness={0.2} />
        </mesh>
      ))}

      {/* Moving Cars & Modern City Transit Bus */}
      <group ref={car1} position={[-10, 0, 6.35]}>
        <CarModel color="#e11d48" dir={1} />
      </group>
      <group ref={car2} position={[8, 0, 10.85]}>
        <CarModel color="#f8fafc" dir={-1} />
      </group>
      <group ref={busRef} position={[12, 0, 9.55]}>
        <BusModel dir={-1} />
      </group>
      {/* Parked Accent SUV near right curb */}
      <CarModel color="#0a3e97" position={[10.8, 0, 5.45]} dir={1} />

      {/* Student walking toward glass entrance */}
      <group ref={walker} position={[0.9, 0.16, 3.6]}>
        <ModelAsset
          url={MODEL_REGISTRY.student}
          fallback={
            <PersonFigure
              rotation={[0, Math.PI, 0]}
              withBackpack
              withPassport
              gesture="walk"
            />
          }
        />
      </group>

      {/* Subtle warm sunlight */}
      <pointLight position={[0, 4.5, 6]} intensity={1.8} color="#fff7ed" distance={22} />
    </group>
  );
};

const BuildingScene = ({ progressRef }) => (
  <group position={[0, 0, ZONE_Z.building]}>
    <ModelAsset
      url={MODEL_REGISTRY.building}
      fallback={<ProceduralBuilding progressRef={progressRef} />}
    />
  </group>
);

export default BuildingScene;

import { useEffect, useMemo, useState } from "react";
import { ZONE_Z } from "./sceneData";
import { createMarbleTexture, createScreenTexture } from "./textures";
import PersonFigure from "./PersonFigure";

const TV_SLIDES = [
  {
    badge: "STUDY IN USA",
    title: "Top US Universities",
    accent: "#2563eb",
    lines: [
      "MIT • Stanford • ASU • Northeastern • UT Dallas",
      "Programs: MS CS, Data Science, AI, MBA, BioTech",
      "Tuition: $18,000 – $45,000 / year",
      "Post-Study Work: Up to 3 yrs (STEM OPT)",
      "Scholarships & Assistantships Available",
    ],
  },
  {
    badge: "STUDY IN UK",
    title: "United Kingdom Campuses",
    accent: "#6366f1",
    lines: [
      "Manchester • Birmingham • Leeds • Coventry",
      "Fast 1-Year Master's Degrees • Sep / Jan / May",
      "Tuition: £14,000 – £26,000 / year",
      "Graduate Route: 2 yrs Post-Study Work",
      "IELTS 6.0–6.5 (MOI at select universities)",
    ],
  },
  {
    badge: "STUDY IN CANADA",
    title: "Canadian Colleges & Unis",
    accent: "#dc2626",
    lines: [
      "Waterloo • Windsor • Dalhousie • Seneca",
      "Paid Co-op & Industry Work Terms",
      "Tuition: CA$16,000 – $34,000 / year",
      "Post-Study Work: PGWP Eligible Programs",
      "Strong Multicultural Student Communities",
    ],
  },
  {
    badge: "STUDY IN AUSTRALIA",
    title: "Australian Universities",
    accent: "#0d9488",
    lines: [
      "Deakin • Wollongong • La Trobe • Curtin",
      "IT, Nursing, Engineering, Business & Analytics",
      "Tuition: A$22,000 – $44,000 / year",
      "Post-Study Work: 2–4 Years",
      "Part-Time Work: Up to 48 hrs / fortnight",
    ],
  },
  {
    badge: "STUDY IN GERMANY",
    title: "German Public & Tech Unis",
    accent: "#f59e0b",
    lines: [
      "TU Munich • RWTH Aachen • TU Berlin • Stuttgart",
      "Low-Tuition Public Engineering & AI Degrees",
      "Tuition: €0 – €14,000 / year",
      "Job Seeker Stay: 18 Months Post-Study",
      "Schengen Access Across Europe",
    ],
  },
];

const PresentationScene = () => {
  const [slideIdx, setSlideIdx] = useState(0);
  const marbleTex = useMemo(() => createMarbleTexture(), []);

  const textures = useMemo(
    () =>
      TV_SLIDES.map((s) =>
        createScreenTexture(s.title, s.lines, s.badge, s.accent)
      ),
    []
  );

  useEffect(() => {
    const id = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % TV_SLIDES.length);
    }, 3200);
    return () => clearInterval(id);
  }, []);

  return (
    <group position={[0, 0, ZONE_Z.presentation]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[12, 9]} />
        <meshStandardMaterial map={marbleTex} roughness={0.32} />
      </mesh>

      {/* Feature Presentation Wall */}
      <mesh position={[0, 2.2, -2.5]} receiveShadow>
        <boxGeometry args={[11, 4.4, 0.25]} />
        <meshStandardMaterial color="#0f172a" roughness={0.75} />
      </mesh>

      {/* Large Wall-Mounted LED TV */}
      <group position={[0, 2.25, -2.28]}>
        {/* Outer sleek bezel */}
        <mesh castShadow>
          <boxGeometry args={[6.4, 3.65, 0.16]} />
          <meshStandardMaterial color="#020617" metalness={0.85} roughness={0.22} />
        </mesh>
        {/* Active glowing LED display cycling USA, UK, Canada, Aus, Germany */}
        <mesh position={[0, 0, 0.095]}>
          <planeGeometry args={[6.1, 3.4]} />
          <meshStandardMaterial
            map={textures[slideIdx]}
            emissiveMap={textures[slideIdx]}
            emissive="#ffffff"
            emissiveIntensity={0.45}
            roughness={0.18}
          />
        </mesh>
      </group>

      {/* Soft TV light bounce */}
      <pointLight position={[0, 2.2, -0.5]} intensity={1.8} color={TV_SLIDES[slideIdx].accent} distance={10} />

      {/* Counsellor pointing toward LED TV */}
      <PersonFigure
        position={[-2.25, 0, -0.35]}
        rotation={[0, 1.05, 0]}
        suitColor="#07224d"
        gesture="point"
      />
      {/* Student watching presentation */}
      <PersonFigure
        position={[1.9, 0, 0.85]}
        rotation={[0, -2.65, 0]}
        suitColor="#0a3e97"
        withBackpack
        gesture="idle"
      />
    </group>
  );
};

export default PresentationScene;

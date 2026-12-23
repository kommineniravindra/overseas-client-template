import { useState } from "react";
import { Link } from "react-router-dom";
import { Plane, ArrowRight } from "lucide-react";
import { WORLD_MAP } from "./worldMapData";
import "../Homestyle/FlightMap.css";

const ROUTES = [
  {
    id: "usa",
    iso: "840",
    name: "USA",
    color: "#2563eb",
    tint: "#c7ddfc",
    duration: "6.4s",
    delay: "0s",
    bend: -125,
    pinOffset: [-58, 24],
    pillWidth: 52,
  },
  {
    id: "canada",
    iso: "124",
    name: "Canada",
    color: "#dc2626",
    tint: "#fecaca",
    duration: "7.0s",
    delay: "1.2s",
    bend: -165,
    pinOffset: [-86, -34],
    pillWidth: 68,
  },
  {
    id: "uk",
    iso: "826",
    name: "UK",
    color: "#4f46e5",
    tint: "#c7d2fe",
    duration: "5.4s",
    delay: "2.1s",
    bend: -82,
    pinOffset: [-14, -36],
    pillWidth: 44,
  },
  {
    id: "ireland",
    iso: "372",
    name: "Ireland",
    color: "#059669",
    tint: "#a7f3d0",
    duration: "5.8s",
    delay: "3.0s",
    bend: -115,
    pinOffset: [-98, -10],
    pillWidth: 62,
  },
  {
    id: "germany",
    iso: "276",
    name: "Germany",
    color: "#d97706",
    tint: "#fde68a",
    duration: "5.1s",
    delay: "0.7s",
    bend: -62,
    pinOffset: [16, -12],
    pillWidth: 74,
  },
  {
    id: "malaysia",
    iso: "458",
    name: "Malaysia",
    color: "#0d9488",
    tint: "#99f6e4",
    duration: "3.8s",
    delay: "1.5s",
    bend: -34,
    pinOffset: [20, -24],
    pillWidth: 74,
  },
  {
    id: "singapore",
    iso: "702",
    name: "Singapore",
    color: "#e11d48",
    tint: "#fecdd3",
    duration: "4.2s",
    delay: "2.6s",
    bend: 28,
    pinOffset: [20, 12],
    pillWidth: 80,
  },
  {
    id: "australia",
    iso: "036",
    name: "Australia",
    color: "#0284c7",
    tint: "#bae6fd",
    duration: "5.6s",
    delay: "0.4s",
    bend: -48,
    pinOffset: [-88, 12],
    pillWidth: 74,
  },
  {
    id: "new-zealand",
    iso: "554",
    name: "New Zealand",
    color: "#7c3aed",
    tint: "#ddd6fe",
    duration: "6.2s",
    delay: "1.9s",
    bend: -86,
    pinOffset: [-106, -24],
    pillWidth: 96,
  },
];

const buildCurvePath = (start, end, bendY) => {
  const [x1, y1] = start;
  const [x2, y2] = end;
  const mx = (x1 + x2) / 2;
  const my = Math.min(y1, y2) + bendY;
  return `M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`;
};

const FlightMap = () => {
  const [selectedId, setSelectedId] = useState("all");
  const origin = WORLD_MAP.cities.macherla;
  const activeRoute = ROUTES.find((r) => r.id === selectedId);

  return (
    <section className="fmap-section">
      <div className="fmap-container">
        {/* Clean Minimal Filter Bar */}
        <div
          className="fmap-filters"
          role="tablist"
          aria-label="Filter flight route"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedId === "all"}
            className={`fmap-pill ${selectedId === "all" ? "is-active" : ""}`}
            onClick={() => setSelectedId("all")}
          >
            <Plane size={13} strokeWidth={2.3} />
            <span>All Routes</span>
          </button>
          {ROUTES.map((route) => (
            <button
              key={route.id}
              type="button"
              role="tab"
              aria-selected={selectedId === route.id}
              className={`fmap-pill ${selectedId === route.id ? "is-active" : ""}`}
              style={{ "--loc-color": route.color }}
              onClick={() => setSelectedId(route.id)}
            >
              <span className="fmap-pill-swatch" />
              <span>{route.name}</span>
            </button>
          ))}
        </div>

        {/* Sleek Borderless Executive World Map */}
        <div className="fmap-stage">
          <svg
            viewBox={`0 0 ${WORLD_MAP.width} ${WORLD_MAP.height}`}
            className="fmap-svg"
            role="img"
            aria-label="Global flight routes from India to USA, Canada, UK, Ireland, Germany, Malaysia, Singapore, Australia, and New Zealand"
          >
            <defs>
              {/* Soft subtle radial ocean sheen */}
              <radialGradient id="fmapOceanSheen" cx="62%" cy="46%" r="58%">
                <stop offset="0%" stopColor="#e8f2ff" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#f8fbff" stopOpacity="0.2" />
              </radialGradient>

              {/* Soft shadow for floating pill labels */}
              <filter id="fmapPillShadow" x="-30%" y="-30%" width="160%" height="180%">
                <feDropShadow
                  dx="0"
                  dy="2"
                  stdDeviation="3"
                  floodColor="#07224d"
                  floodOpacity="0.14"
                />
              </filter>

              {/* Sleek chevron arrowheads matched to each country color */}
              {ROUTES.map((route) => (
                <marker
                  key={`arrow-${route.id}`}
                  id={`fmapArrow-${route.id}`}
                  viewBox="0 0 10 10"
                  refX="8.5"
                  refY="5"
                  markerWidth="5.8"
                  markerHeight="5.8"
                  orient="auto"
                >
                  <path
                    d="M 1 1.5 L 8.5 5 L 1 8.5"
                    fill="none"
                    stroke={route.color}
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </marker>
              ))}
            </defs>

            {/* Subtle ocean backdrop */}
            <rect
              width={WORLD_MAP.width}
              height={WORLD_MAP.height}
              fill="url(#fmapOceanSheen)"
            />

            {/* World base countries */}
            <path d={WORLD_MAP.basePath} className="fmap-base-land" />

            {/* Highlighted destination countries */}
            {ROUTES.map((route) => {
              const path = WORLD_MAP.destPaths[route.iso];
              if (!path) return null;
              const isFocused = selectedId === route.id;
              const isAll = selectedId === "all";
              return (
                <path
                  key={route.iso}
                  d={path}
                  className={`fmap-dest-land ${
                    isFocused ? "is-focused" : isAll ? "is-lit" : ""
                  }`}
                  style={{
                    "--loc-color": route.color,
                    "--loc-tint": route.tint,
                  }}
                  onClick={() =>
                    setSelectedId((prev) =>
                      prev === route.id ? "all" : route.id
                    )
                  }
                />
              );
            })}

            {/* India highlighted cleanly in brand navy */}
            <path d={WORLD_MAP.indiaPath} className="fmap-india-land" />

            {/* Flight arcs, arrowheads, and smooth airplanes */}
            {ROUTES.map((route) => {
              const target = WORLD_MAP.cities[route.id];
              const d = buildCurvePath(origin, target, route.bend);
              const isFocused = selectedId === route.id;
              const isDimmed = selectedId !== "all" && !isFocused;
              return (
                <g
                  key={route.id}
                  className={`fmap-route-group ${isDimmed ? "is-dimmed" : ""} ${
                    isFocused ? "is-focused" : ""
                  }`}
                >
                  {/* Thin elegant arc under-stroke */}
                  <path
                    d={d}
                    fill="none"
                    stroke={route.color}
                    strokeOpacity={isFocused ? 0.25 : 0.14}
                    strokeWidth={isFocused ? 4.5 : 2.6}
                  />

                  {/* Crisp dashed animated flight trail */}
                  <path
                    d={d}
                    fill="none"
                    stroke={route.color}
                    strokeOpacity={isFocused ? 0.98 : 0.72}
                    strokeWidth={isFocused ? 2.2 : 1.5}
                    strokeDasharray={isFocused ? "6 5" : "5 6"}
                    className="fmap-route-dash"
                    markerEnd={`url(#fmapArrow-${route.id})`}
                  />

                  {/* Sleek minimalist airplane gliding along the arc */}
                  <path
                    d="M8.5 0 L2 -1.9 L-2.4 -6.8 L-4.1 -6.8 L-2 -1.4 L-6.2 -0.8 L-8.2 -2.7 L-9.3 -2.7 L-8.3 0 L-9.3 2.7 L-8.2 2.7 L-6.2 0.8 L-2 1.4 L-4.1 6.8 L-2.4 6.8 L2 1.9 Z"
                    fill={route.color}
                    stroke="#ffffff"
                    strokeWidth="0.95"
                  >
                    <animateMotion
                      dur={route.duration}
                      begin={route.delay}
                      repeatCount="indefinite"
                      rotate="auto"
                      path={d}
                    />
                  </path>

                  {/* Tiny crisp city beacon dot */}
                  <circle
                    cx={target[0]}
                    cy={target[1]}
                    r={isFocused ? 5.2 : 4}
                    fill={route.color}
                    stroke="#ffffff"
                    strokeWidth="1.8"
                    className="fmap-city-dot"
                    onClick={() =>
                      setSelectedId((prev) =>
                        prev === route.id ? "all" : route.id
                      )
                    }
                  />
                </g>
              );
            })}

            {/* Clean non-overlapping floating country pills (rendered on top layer) */}
            {ROUTES.map((route) => {
              const target = WORLD_MAP.cities[route.id];
              const isFocused = selectedId === route.id;
              const isDimmed = selectedId !== "all" && !isFocused;
              const px = target[0] + route.pinOffset[0];
              const py = target[1] + route.pinOffset[1];
              return (
                <g
                  key={`pill-${route.id}`}
                  transform={`translate(${px}, ${py})`}
                  className={`fmap-pill-node ${isDimmed ? "is-dimmed" : ""} ${
                    isFocused ? "is-focused" : ""
                  }`}
                  style={{ "--loc-color": route.color }}
                  filter="url(#fmapPillShadow)"
                  onClick={() =>
                    setSelectedId((prev) =>
                      prev === route.id ? "all" : route.id
                    )
                  }
                >
                  <rect
                    width={route.pillWidth}
                    height="20"
                    rx="10"
                    className="fmap-svg-pill-bg"
                  />
                  <circle
                    cx="10"
                    cy="10"
                    r="3.2"
                    fill={isFocused ? "#ffffff" : route.color}
                  />
                  <text x="18" y="13.5" className="fmap-svg-pill-text">
                    {route.name}
                  </text>
                </g>
              );
            })}

            {/* Origin Hub: India (Macherla, AP) */}
            <g className="fmap-origin">
              <circle
                cx={origin[0]}
                cy={origin[1]}
                r="14"
                fill="none"
                stroke="#f46d0a"
                strokeWidth="1.8"
                className="fmap-origin-ring"
              />
              <circle
                cx={origin[0]}
                cy={origin[1]}
                r="24"
                fill="none"
                stroke="#f46d0a"
                strokeWidth="1.2"
                className="fmap-origin-ring is-outer"
              />
              <circle
                cx={origin[0]}
                cy={origin[1]}
                r="6"
                fill="#f46d0a"
                stroke="#ffffff"
                strokeWidth="2.2"
              />
              <g filter="url(#fmapPillShadow)">
                <rect
                  x={origin[0] - 32}
                  y={origin[1] + 14}
                  width="64"
                  height="22"
                  rx="11"
                  fill="#07224d"
                />
                <text
                  x={origin[0]}
                  y={origin[1] + 28.5}
                  textAnchor="middle"
                  className="fmap-origin-label"
                >
                  INDIA
                </text>
              </g>
            </g>
          </svg>
          {activeRoute && (
            <Link
              to={`/destinations/${activeRoute.id}`}
              className="fmap-explore-chip"
              style={{ "--loc-color": activeRoute.color }}
            >
              <span>Explore {activeRoute.name} Study Guide</span>
              <ArrowRight size={15} strokeWidth={2.4} />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
};

export default FlightMap;

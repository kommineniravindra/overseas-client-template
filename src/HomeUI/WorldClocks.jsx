import { useState, useEffect } from "react";
import { Sun, Moon } from "lucide-react";
import "../Homestyle/WorldClocks.css";

const ZONES = [
  { id: "in", name: "India", tz: "Asia/Kolkata", isLocal: true },
  { id: "us", name: "USA", tz: "America/New_York" },
  { id: "uk", name: "UK", tz: "Europe/London" },
  { id: "ca", name: "Canada", tz: "America/Toronto" },
  { id: "de", name: "Germany", tz: "Europe/Berlin" },
  { id: "ie", name: "Ireland", tz: "Europe/Dublin" },
  { id: "my", name: "Malaysia", tz: "Asia/Kuala_Lumpur" },
  { id: "sg", name: "Singapore", tz: "Asia/Singapore" },
  { id: "au", name: "Australia", tz: "Australia/Sydney" },
  { id: "nz", name: "New Zealand", tz: "Pacific/Auckland" },
];

const getZoneParts = (date, timeZone) => {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone,
    hour12: false,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    weekday: "short",
    day: "2-digit",
    month: "short",
  }).formatToParts(date);

  const map = {};
  for (const part of parts) {
    map[part.type] = part.value;
  }

  const h24 = parseInt(map.hour, 10) % 24;
  const m = parseInt(map.minute, 10);
  const s = parseInt(map.second, 10);
  const isDay = h24 >= 6 && h24 < 18;
  const ampm = h24 >= 12 ? "PM" : "AM";
  const h12 = h24 % 12 || 12;

  return {
    h24,
    m,
    s,
    isDay,
    timeLabel: `${String(h12).padStart(2, "0")}:${String(m).padStart(2, "0")}`,
    ampm,
    dateLabel: `${map.weekday}, ${map.day} ${map.month}`,
  };
};

const WorldClocks = () => {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="wclock-section">
      <div className="wclock-container">
        <div className="wclock-header">
          <h2 className="wclock-title">
            World <span className="wclock-title-accent">Clocks</span>
          </h2>
        </div>

        {/* Shared SVG Wood & Brass Definitions */}
        <svg className="wclock-defs" width="0" height="0" aria-hidden="true">
          <defs>
            {/* Rich carved walnut wood frame gradient */}
            <radialGradient id="woodBezel" cx="32%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#9c6639" />
              <stop offset="38%" stopColor="#6f4322" />
              <stop offset="76%" stopColor="#4a2a12" />
              <stop offset="100%" stopColor="#2e1808" />
            </radialGradient>

            {/* Lighter teak rim accent */}
            <linearGradient id="woodHighlight" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#c98e55" stopOpacity="0.65" />
              <stop offset="50%" stopColor="#6b3e1f" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#1e0e04" stopOpacity="0.7" />
            </linearGradient>

            {/* Sleek brushed trim ring harmonized with brand orange-gold */}
            <linearGradient id="brassRing" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffae52" />
              <stop offset="40%" stopColor="#f46d0a" />
              <stop offset="75%" stopColor="#ffd28a" />
              <stop offset="100%" stopColor="#c45005" />
            </linearGradient>

            {/* Crisp white-sky dial matching home page theme */}
            <radialGradient id="ivoryDial" cx="50%" cy="42%" r="60%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="78%" stopColor="#f3f7fd" />
              <stop offset="100%" stopColor="#dce7f5" />
            </radialGradient>

            {/* Subtle glass sheen */}
            <linearGradient id="glassSheen" x1="20%" y1="0%" x2="80%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.32" />
              <stop offset="38%" stopColor="#ffffff" stopOpacity="0.06" />
              <stop offset="55%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>

            {/* Soft wood-grain pattern */}
            <pattern
              id="woodGrain"
              width="60"
              height="60"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M0 6 Q20 3 40 7 T60 5 M0 16 Q18 19 36 14 T60 17 M0 28 Q22 24 44 29 T60 27 M0 40 Q16 44 38 38 T60 41 M0 52 Q24 48 42 53 T60 51"
                fill="none"
                stroke="rgba(26, 12, 4, 0.28)"
                strokeWidth="1.2"
              />
            </pattern>

            {/* Hand drop shadow */}
            <filter id="handShadow" x="-30%" y="-30%" width="160%" height="160%">
              <feDropShadow
                dx="0.8"
                dy="1.4"
                stdDeviation="0.9"
                floodColor="#1a0d04"
                floodOpacity="0.38"
              />
            </filter>
          </defs>
        </svg>

        <div className="wclock-grid">
          {ZONES.map((zone) => {
            const { h24, m, s, isDay, timeLabel, ampm, dateLabel } =
              getZoneParts(now, zone.tz);
            const hourAngle = ((h24 % 12) + m / 60) * 30;
            const minuteAngle = (m + s / 60) * 6;
            const secondAngle = s * 6;

            return (
              <div
                key={zone.id}
                className={`wclock-card ${zone.isLocal ? "is-local" : ""}`}
              >
                {/* Realistic Wooden Wall Clock */}
                <div className="wclock-dial-wrap">
                  <svg
                    viewBox="0 0 120 120"
                    className="wclock-dial"
                    aria-hidden="true"
                  >
                    {/* Outer carved wooden bezel */}
                    <circle cx="60" cy="60" r="57" fill="url(#woodBezel)" />
                    <circle cx="60" cy="60" r="57" fill="url(#woodGrain)" />
                    <circle
                      cx="60"
                      cy="60"
                      r="55.5"
                      fill="none"
                      stroke="url(#woodHighlight)"
                      strokeWidth="2.5"
                    />

                    {/* Inner bevel recess & brushed brass ring */}
                    <circle
                      cx="60"
                      cy="60"
                      r="46.5"
                      fill="none"
                      stroke="url(#brassRing)"
                      strokeWidth="2.4"
                    />

                    {/* Clock face (always crisp white) */}
                    <circle cx="60" cy="60" r="44.8" fill="url(#ivoryDial)" />

                    {/* Delicate inner chapter ring */}
                    <circle
                      cx="60"
                      cy="60"
                      r="39.5"
                      fill="none"
                      className="wclock-chapter-ring"
                    />

                    {/* 12 Hour ticks */}
                    {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(
                      (deg) => (
                        <line
                          key={deg}
                          x1="60"
                          y1={deg % 90 === 0 ? "18.5" : "20.5"}
                          x2="60"
                          y2={deg % 90 === 0 ? "23" : "24.5"}
                          className={
                            deg % 90 === 0
                              ? "wclock-tick-major"
                              : "wclock-tick"
                          }
                          transform={`rotate(${deg} 60 60)`}
                        />
                      )
                    )}

                    {/* Classic Roman/Serif Cardinal Numerals */}
                    <text x="60" y="32" textAnchor="middle" className="wclock-numeral">
                      12
                    </text>
                    <text x="90" y="63.5" textAnchor="middle" className="wclock-numeral">
                      3
                    </text>
                    <text x="60" y="95" textAnchor="middle" className="wclock-numeral">
                      6
                    </text>
                    <text x="30" y="63.5" textAnchor="middle" className="wclock-numeral">
                      9
                    </text>

                    {/* Hands with natural drop shadow */}
                    <g filter="url(#handShadow)">
                      {/* Hour hand */}
                      <line
                        x1="60"
                        y1="63"
                        x2="60"
                        y2="37"
                        className="wclock-hand-hour"
                        transform={`rotate(${hourAngle} 60 60)`}
                      />
                      {/* Minute hand */}
                      <line
                        x1="60"
                        y1="65"
                        x2="60"
                        y2="25"
                        className="wclock-hand-minute"
                        transform={`rotate(${minuteAngle} 60 60)`}
                      />
                      {/* Sweeping antique-copper second hand */}
                      <g transform={`rotate(${secondAngle} 60 60)`}>
                        <line
                          x1="60"
                          y1="71"
                          x2="60"
                          y2="22"
                          className="wclock-hand-second"
                        />
                        <circle cx="60" cy="69" r="1.8" className="wclock-second-tail" />
                      </g>
                    </g>

                    {/* Center brass cap */}
                    <circle cx="60" cy="60" r="4" fill="url(#brassRing)" />
                    <circle cx="60" cy="60" r="1.5" fill="#07224d" />

                    {/* Subtle curved glass reflection */}
                    <circle cx="60" cy="60" r="44.8" fill="url(#glassSheen)" />
                  </svg>
                </div>

                {/* Brushed Brass Nameplate Plaque */}
                <div className="wclock-plaque">
                  <div className="wclock-plaque-head">
                    <h3 className="wclock-country">{zone.name}</h3>
                    <span className="wclock-date">{dateLabel}</span>
                  </div>
                  <div className="wclock-digital-row">
                    <span
                      className={`wclock-period-icon ${isDay ? "is-sun" : "is-moon"}`}
                      title={isDay ? "Daytime" : "Nighttime"}
                      aria-label={isDay ? "Daytime" : "Nighttime"}
                    >
                      {isDay ? (
                        <Sun size={13} strokeWidth={2.4} />
                      ) : (
                        <Moon size={12} strokeWidth={2.4} />
                      )}
                    </span>
                    <p className="wclock-digital">
                      {timeLabel} <span>{ampm}</span>
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WorldClocks;

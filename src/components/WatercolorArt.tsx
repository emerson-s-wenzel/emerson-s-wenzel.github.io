import React from "react";

export type ArtKind = "bubbles" | "bars" | "strokes" | "swarm" | "grid" | "bleed" | "map";

export function BackgroundWashes() {
  return (
    <>
      <svg
        aria-hidden="true"
        className="wc-wash wc-wash-a"
        viewBox="0 0 900 820"
      >
        <defs>
          <filter id="wcA" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves={4} seed={7} />
            <feDisplacementMap in="SourceGraphic" scale={90} />
            <feGaussianBlur stdDeviation={3} />
          </filter>
          <filter id="wcAe" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves={4} seed={7} />
            <feDisplacementMap in="SourceGraphic" scale={90} />
            <feGaussianBlur stdDeviation={0.4} />
          </filter>
        </defs>
        <g filter="url(#wcA)">
          <ellipse cx="520" cy="360" rx="300" ry="230" fill="#7C93C3" opacity="0.36" />
          <ellipse cx="640" cy="300" rx="170" ry="140" fill="#7C93C3" opacity="0.28" />
          <ellipse cx="380" cy="520" rx="150" ry="110" fill="#E2B45E" opacity="0.30" />
          <ellipse cx="700" cy="560" rx="120" ry="90" fill="#D9998B" opacity="0.30" />
        </g>
        <g filter="url(#wcAe)" fill="none" strokeWidth={2.5}>
          <ellipse cx="520" cy="360" rx="300" ry="230" stroke="#7C93C3" opacity="0.75" />
          <ellipse cx="380" cy="520" rx="150" ry="110" stroke="#B88A2E" opacity="0.4" />
          <ellipse cx="700" cy="560" rx="120" ry="90" stroke="#B26E62" opacity="0.4" />
        </g>
      </svg>

      <svg
        aria-hidden="true"
        className="wc-wash wc-wash-b"
        viewBox="0 0 760 700"
      >
        <defs>
          <filter id="wcB" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.014" numOctaves={4} seed={21} />
            <feDisplacementMap in="SourceGraphic" scale={80} />
            <feGaussianBlur stdDeviation={3} />
          </filter>
          <filter id="wcBe" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.014" numOctaves={4} seed={21} />
            <feDisplacementMap in="SourceGraphic" scale={80} />
            <feGaussianBlur stdDeviation={0.4} />
          </filter>
        </defs>
        <g filter="url(#wcB)">
          <ellipse cx="330" cy="330" rx="260" ry="200" fill="#9DB79B" opacity="0.30" />
          <ellipse cx="440" cy="420" rx="140" ry="110" fill="#7C93C3" opacity="0.22" />
        </g>
        <g filter="url(#wcBe)" fill="none" strokeWidth={2.5}>
          <ellipse cx="330" cy="330" rx="260" ry="200" stroke="#5F7A5D" opacity="0.4" />
        </g>
      </svg>

      <svg
        aria-hidden="true"
        className="wc-wash wc-wash-c"
        viewBox="0 0 700 620"
      >
        <defs>
          <filter id="wcC" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.013" numOctaves={4} seed={44} />
            <feDisplacementMap in="SourceGraphic" scale={80} />
            <feGaussianBlur stdDeviation={3} />
          </filter>
          <filter id="wcCe" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.013" numOctaves={4} seed={44} />
            <feDisplacementMap in="SourceGraphic" scale={80} />
            <feGaussianBlur stdDeviation={0.4} />
          </filter>
        </defs>
        <g filter="url(#wcC)">
          <ellipse cx="360" cy="300" rx="240" ry="180" fill="#D9998B" opacity="0.26" />
          <ellipse cx="260" cy="380" rx="130" ry="100" fill="#E2B45E" opacity="0.26" />
        </g>
        <g filter="url(#wcCe)" fill="none" strokeWidth={2.5}>
          <ellipse cx="360" cy="300" rx="240" ry="180" stroke="#B26E62" opacity="0.4" />
          <ellipse cx="260" cy="380" rx="130" ry="100" stroke="#B88A2E" opacity="0.35" />
        </g>
      </svg>

      <svg aria-hidden="true" className="paper-grain">
        <filter id="paperGrain">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#paperGrain)" />
      </svg>
    </>
  );
}

const SWARM_DOTS: [number, number, number][] = [
  [134.3, 107.0, 2.5], [268.3, 84.3, 2.1], [180.1, 193.9, 1.7], [168.4, 92.1, 1.7],
  [349.6, 44.4, 1.8], [174.8, 167.2, 2.9], [11.1, 106.0, 3.0], [333.5, 72.5, 2.0],
  [260.2, 217.0, 2.0], [139.6, 133.8, 2.4], [237.7, 134.9, 2.4], [258.1, 204.0, 1.9],
  [214.5, 107.4, 2.0], [183.3, 129.1, 1.9], [283.9, 154.7, 3.0], [176.0, 210.0, 2.7],
  [34.6, 72.4, 1.7], [319.5, 26.4, 2.4], [318.4, 218.7, 2.6], [194.6, 67.1, 2.8],
  [256.0, 118.3, 2.5], [189.6, 199.5, 1.8], [137.0, 80.9, 2.7], [310.8, 121.3, 2.1],
  [326.1, 230.3, 2.2], [161.8, 31.0, 2.7], [288.7, 161.3, 2.2], [279.2, 163.2, 2.9],
  [114.8, 99.7, 1.9], [244.4, 93.8, 2.4], [289.3, 196.1, 2.2], [16.3, 50.5, 2.9],
  [202.4, 83.8, 2.5], [320.9, 216.4, 2.9], [170.7, 21.0, 2.7], [243.4, 119.5, 1.7],
  [315.9, 218.7, 1.7], [123.0, 102.2, 2.1], [348.8, 90.0, 1.8], [188.7, 216.7, 1.6],
  [270.9, 123.5, 2.1], [249.7, 169.9, 3.0], [283.7, 114.1, 2.0], [303.7, 136.5, 2.6],
  [43.8, 100.9, 1.8], [198.2, 76.2, 2.7], [233.0, 240.3, 2.7], [167.3, 8.0, 2.7],
  [302.3, 19.6, 1.9], [84.0, 89.4, 2.0], [345.4, 189.1, 2.9], [104.8, 117.2, 1.9],
  [327.4, 125.4, 2.5], [286.1, 132.5, 2.3], [122.0, 9.9, 1.7], [108.5, 204.4, 1.8],
  [32.9, 130.2, 2.7],
];

export function CardWatercolor({ kind, uid }: { kind: ArtKind; uid: string }) {
  const wId = `wc_${uid}_w`;
  const pId = `wc_${uid}_p`;
  const dId = `wc_${uid}_d`;

  if (kind === "bubbles") {
    return (
      <svg role="img" aria-label="Watercolor of stacked speech bubbles" viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" className="card-art" style={{ background: "#F1F3F8" }}>
        <defs>
          <filter id={wId} x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves={3} seed={4} />
            <feDisplacementMap in="SourceGraphic" scale={16} />
            <feGaussianBlur stdDeviation={1.2} />
          </filter>
          <filter id={pId} x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.08" numOctaves={3} seed={11} />
            <feDisplacementMap in="SourceGraphic" scale={3} />
          </filter>
        </defs>
        <g filter={`url(#${wId})`}>
          <rect x="70" y="40" width="190" height="58" rx="22" fill="#6F8DC6" opacity="0.42" />
          <path d="M96 96 l-12 22 l30 -20 z" fill="#6F8DC6" opacity="0.42" />
          <rect x="140" y="100" width="180" height="58" rx="22" fill="#D9998B" opacity="0.38" />
          <path d="M166 156 l-12 22 l30 -20 z" fill="#D9998B" opacity="0.38" />
          <rect x="90" y="160" width="160" height="58" rx="22" fill="#E2B45E" opacity="0.42" />
          <path d="M116 216 l-12 22 l30 -20 z" fill="#E2B45E" opacity="0.42" />
        </g>
        <g filter={`url(#${pId})`} stroke="#5A5763" strokeWidth="1.2" opacity="0.55" strokeLinecap="round">
          <path d="M94 64 h120 M94 76 h80" />
          <path d="M164 124 h110 M164 136 h70" />
          <path d="M114 184 h90 M114 196 h50" />
        </g>
      </svg>
    );
  }

  if (kind === "bars") {
    return (
      <svg role="img" aria-label="Watercolor bar chart" viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" className="card-art" style={{ background: "#F2F5EF" }}>
        <defs>
          <filter id={wId} x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves={3} seed={8} />
            <feDisplacementMap in="SourceGraphic" scale={16} />
            <feGaussianBlur stdDeviation={1.2} />
          </filter>
          <filter id={pId} x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.08" numOctaves={3} seed={11} />
            <feDisplacementMap in="SourceGraphic" scale={3} />
          </filter>
        </defs>
        <g filter={`url(#${wId})`}>
          <rect x="70" y="145" width="30" height="60" fill="#8FA67A" opacity="0.5" />
          <rect x="116" y="110" width="30" height="95" fill="#6F8DC6" opacity="0.5" />
          <rect x="162" y="125" width="30" height="80" fill="#E2B45E" opacity="0.5" />
          <rect x="208" y="75" width="30" height="130" fill="#8FA67A" opacity="0.5" />
          <rect x="254" y="90" width="30" height="115" fill="#6F8DC6" opacity="0.5" />
          <rect x="300" y="45" width="30" height="160" fill="#D9998B" opacity="0.5" />
        </g>
        <g filter={`url(#${pId})`} stroke="#5A5763" strokeWidth="1.2" fill="none" opacity="0.6">
          <path d="M55 206 H350 M55 206 V40" />
          <path d="M70 150 C 130 120, 200 110, 340 50" strokeDasharray="4 5" />
        </g>
      </svg>
    );
  }

  if (kind === "strokes") {
    const strokes: [string, string][] = [
      ["M55 30 C 135 24, 257 36, 337 30", "#6F8DC6"],
      ["M74 44 C 154 38, 228 50, 308 44", "#E2B45E"],
      ["M63 58 C 143 52, 278 64, 358 58", "#6F8DC6"],
      ["M78 72 C 158 66, 250 78, 330 72", "#8FA67A"],
      ["M80 86 C 160 80, 257 92, 337 86", "#6F8DC6"],
      ["M44 100 C 124 94, 258 106, 338 100", "#E2B45E"],
      ["M40 114 C 120 108, 278 120, 358 114", "#6F8DC6"],
      ["M93 128 C 173 122, 250 134, 330 128", "#8FA67A"],
      ["M56 142 C 136 136, 255 148, 335 142", "#6F8DC6"],
      ["M54 156 C 134 150, 232 162, 312 156", "#E2B45E"],
      ["M85 170 C 165 164, 250 176, 330 170", "#6F8DC6"],
      ["M74 184 C 154 178, 273 190, 353 184", "#8FA67A"],
      ["M75 198 C 155 192, 250 204, 330 198", "#6F8DC6"],
      ["M65 212 C 145 206, 260 218, 340 212", "#E2B45E"],
    ];
    return (
      <svg role="img" aria-label="Watercolor of many parallel brushstrokes" viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" className="card-art" style={{ background: "#F8F4EA" }}>
        <defs>
          <filter id={wId} x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves={3} seed={5} />
            <feDisplacementMap in="SourceGraphic" scale={10} />
            <feGaussianBlur stdDeviation={0.8} />
          </filter>
        </defs>
        <g filter={`url(#${wId})`} fill="none" strokeLinecap="round">
          {strokes.map(([d, color], idx) => (
            <path key={idx} d={d} stroke={color} strokeWidth="7" opacity="0.5" />
          ))}
        </g>
      </svg>
    );
  }

  if (kind === "swarm") {
    return (
      <svg role="img" aria-label="Watercolor of a swarm of dots gathering at color pools" viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" className="card-art" style={{ background: "#FAF0EC" }}>
        <defs>
          <filter id={wId} x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves={3} seed={12} />
            <feDisplacementMap in="SourceGraphic" scale={24} />
            <feGaussianBlur stdDeviation={2} />
          </filter>
        </defs>
        <g filter={`url(#${wId})`}>
          <ellipse cx="90" cy="70" rx="50" ry="34" fill="#E2B45E" opacity="0.45" />
          <ellipse cx="310" cy="90" rx="58" ry="38" fill="#8FA67A" opacity="0.45" />
          <ellipse cx="220" cy="195" rx="54" ry="32" fill="#D9998B" opacity="0.42" />
        </g>
        <g fill="#3E4C78" opacity="0.7">
          {SWARM_DOTS.map(([cx, cy, r], idx) => (
            <circle key={idx} cx={cx} cy={cy} r={r} />
          ))}
        </g>
      </svg>
    );
  }

  if (kind === "grid") {
    return (
      <svg role="img" aria-label="Watercolor paths winding across a pencil grid" viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" className="card-art" style={{ background: "#F1F3F8" }}>
        <defs>
          <filter id={wId} x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves={3} seed={9} />
            <feDisplacementMap in="SourceGraphic" scale={8} />
            <feGaussianBlur stdDeviation={0.6} />
          </filter>
          <filter id={pId} x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.08" numOctaves={3} seed={11} />
            <feDisplacementMap in="SourceGraphic" scale={3} />
          </filter>
        </defs>
        <g filter={`url(#${pId})`} stroke="#5A5763" strokeWidth="0.8" opacity="0.28">
          {[40, 70, 100, 130, 160, 190, 220, 250, 280, 310, 340, 370].map((x) => (
            <path key={`v${x}`} d={`M${x} 15 V235`} />
          ))}
          {[25, 55, 85, 115, 145, 175, 205, 235].map((y) => (
            <path key={`h${y}`} d={`M15 ${y} H385`} />
          ))}
        </g>
        <g filter={`url(#${wId})`} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="8">
          <path d="M40 205 H130 V115 H220 V55 H370" stroke="#6F8DC6" opacity="0.55" />
          <path d="M40 55 H100 V175 H250 V205 H370" stroke="#D9998B" opacity="0.5" />
          <path d="M160 235 V145 H310 V25" stroke="#8FA67A" opacity="0.55" />
        </g>
      </svg>
    );
  }

  if (kind === "bleed") {
    return (
      <svg role="img" aria-label="Watercolor wash bleeding across a dashed line" viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" className="card-art" style={{ background: "#F2F5EF" }}>
        <defs>
          <filter id={wId} x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves={3} seed={14} />
            <feDisplacementMap in="SourceGraphic" scale={30} />
            <feGaussianBlur stdDeviation={2} />
          </filter>
        </defs>
        <g filter={`url(#${wId})`}>
          <path d="M30 40 H215 V210 H30 Z" fill="#8FA67A" opacity="0.45" />
          <path d="M200 110 C 240 100, 260 130, 300 125 C 320 140, 290 160, 250 158 C 230 170, 210 160, 200 150 Z" fill="#8FA67A" opacity="0.45" />
          <path d="M60 80 H180 V170 H60 Z" fill="#6F8DC6" opacity="0.25" />
        </g>
        <path d="M220 18 V232" stroke="#3E3B47" strokeWidth="2" strokeDasharray="7 6" opacity="0.75" />
      </svg>
    );
  }

  // map
  const pts: [number, number][] = [
    [60, 163], [140, 92], [210, 154], [270, 116], [340, 96], [287, 200], [124, 205],
  ];
  return (
    <svg role="img" aria-label="Watercolor map with charging station dots" viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" className="card-art" style={{ background: "#F8F4EA" }}>
      <defs>
        <filter id={wId} x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves={3} seed={6} />
          <feDisplacementMap in="SourceGraphic" scale={22} />
          <feGaussianBlur stdDeviation={2} />
        </filter>
        <filter id={pId} x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.08" numOctaves={3} seed={11} />
          <feDisplacementMap in="SourceGraphic" scale={3} />
        </filter>
        <filter id={dId} x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves={3} seed={2} />
          <feDisplacementMap in="SourceGraphic" scale={6} />
          <feGaussianBlur stdDeviation={1.5} />
        </filter>
      </defs>
      <g filter={`url(#${wId})`}>
        <ellipse cx="110" cy="80" rx="70" ry="40" fill="#8FA67A" opacity="0.35" />
        <ellipse cx="300" cy="185" rx="80" ry="44" fill="#E2B45E" opacity="0.32" />
      </g>
      <g filter={`url(#${pId})`} stroke="#5A5763" strokeWidth="1.3" fill="none" opacity="0.55">
        <path d="M10 170 C 100 150, 160 190, 240 140 S 360 90, 395 110" />
        <path d="M120 10 C 130 80, 100 150, 150 240" />
        <path d="M260 10 C 250 70, 300 150, 280 240" />
      </g>
      <g filter={`url(#${dId})`}>
        {pts.map(([cx, cy], idx) => (
          <React.Fragment key={idx}>
            <circle cx={cx} cy={cy} r="11" fill="#6F8DC6" opacity="0.35" />
            <circle cx={cx} cy={cy} r="4" fill="#3E5FA8" opacity="0.85" />
          </React.Fragment>
        ))}
      </g>
    </svg>
  );
}

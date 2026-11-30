import { KawaiiSceneKey } from './KawaiiScenes';

/**
 * Detailed full-bleed 2D sunlit storybook SVG scenes (crisp dark-brown #5A3927 outlines,
 * warm cel-shading, detailed rooms/outdoors, and expressive rosy-cheeked chibi characters)
 * for concepts awaiting raster image generation once image quota resets.
 */

const INK = '#5A3927';

function ChibiHead({
  cx,
  cy,
  r = 22,
  hair = '#6B4226',
  happy = true,
  eyesOpen = false,
  glasses = false,
}: {
  cx: number;
  cy: number;
  r?: number;
  hair?: string;
  happy?: boolean;
  eyesOpen?: boolean;
  glasses?: boolean;
}) {
  return (
    <g>
      {/* Ears */}
      <circle cx={cx - r * 0.94} cy={cy + r * 0.14} r={r * 0.22} fill="#FFE0C2" stroke={INK} strokeWidth="2.4" />
      <circle cx={cx + r * 0.94} cy={cy + r * 0.14} r={r * 0.22} fill="#FFE0C2" stroke={INK} strokeWidth="2.4" />
      {/* Face */}
      <circle cx={cx} cy={cy} r={r} fill="#FFE5CC" stroke={INK} strokeWidth="2.6" />
      {/* Fluffy chibi hair */}
      <path
        d={`M${cx - r * 1.05} ${cy - r * 0.05}
            C${cx - r * 1.15} ${cy - r * 0.95} ${cx - r * 0.3} ${cy - r * 1.3} ${cx + r * 0.1} ${cy - r * 1.15}
            C${cx + r * 0.65} ${cy - r * 1.25} ${cx + r * 1.15} ${cy - r * 0.78} ${cx + r * 1.04} ${cy - r * 0.05}
            C${cx + r * 0.85} ${cy - r * 0.42} ${cx + r * 0.55} ${cy - r * 0.35} ${cx + r * 0.35} ${cy - r * 0.52}
            C${cx + r * 0.12} ${cy - r * 0.3} ${cx - r * 0.18} ${cy - r * 0.32} ${cx - r * 0.4} ${cy - r * 0.5}
            C${cx - r * 0.68} ${cy - r * 0.32} ${cx - r * 0.9} ${cy - r * 0.35} ${cx - r * 1.05} ${cy - r * 0.05} Z`}
        fill={hair}
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Rosy cheeks */}
      <ellipse cx={cx - r * 0.52} cy={cy + r * 0.28} rx={r * 0.2} ry={r * 0.11} fill="#F89B8F" opacity="0.65" />
      <ellipse cx={cx + r * 0.52} cy={cy + r * 0.28} rx={r * 0.2} ry={r * 0.11} fill="#F89B8F" opacity="0.65" />
      {/* Eyes */}
      {eyesOpen ? (
        <>
          <circle cx={cx - r * 0.36} cy={cy + r * 0.06} r={r * 0.13} fill={INK} />
          <circle cx={cx + r * 0.36} cy={cy + r * 0.06} r={r * 0.13} fill={INK} />
          <circle cx={cx - r * 0.4} cy={cy + r * 0.01} r={r * 0.045} fill="#FFFFFF" />
          <circle cx={cx + r * 0.32} cy={cy + r * 0.01} r={r * 0.045} fill="#FFFFFF" />
        </>
      ) : (
        <>
          <path
            d={`M${cx - r * 0.5} ${cy + r * 0.08} Q${cx - r * 0.36} ${cy - r * 0.08} ${cx - r * 0.22} ${cy + r * 0.08}`}
            fill="none"
            stroke={INK}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d={`M${cx + r * 0.22} ${cy + r * 0.08} Q${cx + r * 0.36} ${cy - r * 0.08} ${cx + r * 0.5} ${cy + r * 0.08}`}
            fill="none"
            stroke={INK}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </>
      )}
      {glasses && (
        <g stroke={INK} strokeWidth="2" fill="rgba(255,255,255,0.28)">
          <circle cx={cx - r * 0.36} cy={cy + r * 0.07} r={r * 0.26} />
          <circle cx={cx + r * 0.36} cy={cy + r * 0.07} r={r * 0.26} />
          <line x1={cx - r * 0.1} y1={cy + r * 0.07} x2={cx + r * 0.1} y2={cy + r * 0.07} />
        </g>
      )}
      {/* Mouth */}
      {happy ? (
        <path
          d={`M${cx - r * 0.22} ${cy + r * 0.36} Q${cx} ${cy + r * 0.64} ${cx + r * 0.22} ${cy + r * 0.36} Z`}
          fill="#E56B6F"
          stroke={INK}
          strokeWidth="2"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d={`M${cx - r * 0.15} ${cy + r * 0.42} Q${cx} ${cy + r * 0.52} ${cx + r * 0.15} ${cy + r * 0.42}`}
          fill="none"
          stroke={INK}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      )}
    </g>
  );
}

function PottedPlant({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <path d="M0 0 C-10 -14 -6 -24 2 -16 C6 -28 16 -22 8 -6" fill="#63A85E" stroke={INK} strokeWidth="2.2" />
      <path d="M2 0 C12 -14 20 -18 14 -4" fill="#7AC16B" stroke={INK} strokeWidth="2.2" />
      <path d="M-9 0 L11 0 L8 16 L-6 16 Z" fill="#D47A4C" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <rect x="-11" y="-3" width="24" height="5" rx="2" fill="#E08C5E" stroke={INK} strokeWidth="2.2" />
    </g>
  );
}

function SunlitRoomBg() {
  return (
    <g>
      <rect width="180" height="180" fill="#FDF3DC" />
      {/* Sunlit window on right */}
      <rect x="116" y="14" width="52" height="72" rx="4" fill="#CBEAFF" stroke={INK} strokeWidth="2.6" />
      <path d="M118 68 Q134 52 148 64 Q158 56 166 66 L166 84 L118 84 Z" fill="#9CD17A" />
      <line x1="142" y1="14" x2="142" y2="86" stroke={INK} strokeWidth="2.4" />
      <line x1="116" y1="50" x2="168" y2="50" stroke={INK} strokeWidth="2.4" />
      <rect x="112" y="84" width="60" height="7" rx="2" fill="#E0A96D" stroke={INK} strokeWidth="2.2" />
      {/* Sunlight diagonal beams */}
      <polygon points="116,16 166,84 82,180 28,180" fill="#FFF7C8" opacity="0.34" />
      {/* Warm wooden floorboards */}
      <rect x="0" y="132" width="180" height="48" fill="#E6B882" stroke={INK} strokeWidth="2.4" />
      <line x1="0" y1="148" x2="180" y2="148" stroke="#C5915A" strokeWidth="1.6" />
      <line x1="0" y1="164" x2="180" y2="164" stroke="#C5915A" strokeWidth="1.6" />
      <PottedPlant x={156} y={122} scale={0.9} />
    </g>
  );
}

function SunnySkyBg() {
  return (
    <g>
      <rect width="180" height="180" fill="#BFE7FF" />
      <circle cx="150" cy="28" r="16" fill="#FFE066" stroke={INK} strokeWidth="2.2" />
      <path d="M18 34 Q28 22 42 28 Q52 20 62 30 Q70 30 68 40 L16 40 Z" fill="#FFFFFF" opacity="0.92" />
      <path d="M92 48 Q100 38 112 44 Q122 38 128 48 L90 48 Z" fill="#FFFFFF" opacity="0.88" />
      {/* Rolling green hills */}
      <path d="M0 120 Q50 96 108 114 Q148 100 180 112 L180 180 L0 180 Z" fill="#9BD17A" stroke={INK} strokeWidth="2.2" />
      <path d="M0 138 Q68 122 180 138 L180 180 L0 180 Z" fill="#82BE65" />
    </g>
  );
}

export function StorybookScene({ scene }: { scene: KawaiiSceneKey }) {
  switch (scene) {
    case 'student':
      return (
        <svg viewBox="0 0 180 180" className="h-full w-full" aria-hidden="true">
          <SunlitRoomBg />
          {/* Classroom hallway lockers */}
          <rect x="8" y="24" width="44" height="108" rx="4" fill="#8CB8D6" stroke={INK} strokeWidth="2.5" />
          <line x1="30" y1="24" x2="30" y2="132" stroke={INK} strokeWidth="2.2" />
          <line x1="14" y1="36" x2="24" y2="36" stroke={INK} strokeWidth="2" />
          <line x1="36" y1="36" x2="46" y2="36" stroke={INK} strokeWidth="2" />
          {/* Backpack behind character */}
          <rect x="52" y="96" width="52" height="46" rx="14" fill="#F29B4B" stroke={INK} strokeWidth="2.6" />
          {/* Student body in yellow tee + blue overalls */}
          <path d="M62 152 C62 114 72 106 86 106 C100 106 110 114 110 152 Z" fill="#F9C74F" stroke={INK} strokeWidth="2.6" />
          <path d="M68 126 L104 126 L108 156 L64 156 Z" fill="#4D8CC2" stroke={INK} strokeWidth="2.6" />
          <rect x="72" y="106" width="7" height="22" fill="#4D8CC2" stroke={INK} strokeWidth="2.2" />
          <rect x="93" y="106" width="7" height="22" fill="#4D8CC2" stroke={INK} strokeWidth="2.2" />
          {/* Holding stack of textbooks */}
          <rect x="88" y="114" width="38" height="11" rx="3" fill="#E76F51" stroke={INK} strokeWidth="2.4" />
          <rect x="90" y="104" width="34" height="11" rx="3" fill="#63A85E" stroke={INK} strokeWidth="2.4" />
          <circle cx="88" cy="118" r="6" fill="#FFE5CC" stroke={INK} strokeWidth="2.2" />
          <circle cx="118" cy="122" r="6" fill="#FFE5CC" stroke={INK} strokeWidth="2.2" />
          {/* Shoes */}
          <ellipse cx="76" cy="160" rx="10" ry="6" fill="#E05A47" stroke={INK} strokeWidth="2.4" />
          <ellipse cx="98" cy="160" rx="10" ry="6" fill="#E05A47" stroke={INK} strokeWidth="2.4" />
          <ChibiHead cx={86} cy={74} r={27} />
        </svg>
      );

    case 'school':
      return (
        <svg viewBox="0 0 180 180" className="h-full w-full" aria-hidden="true">
          <SunnySkyBg />
          {/* Sunny courtyard path */}
          <path d="M66 180 L80 134 L100 134 L114 180 Z" fill="#F3DFC1" stroke={INK} strokeWidth="2.2" />
          {/* School main building */}
          <rect x="26" y="64" width="128" height="72" rx="6" fill="#FFF2D6" stroke={INK} strokeWidth="2.8" />
          <path d="M18 68 L90 30 L162 68 Z" fill="#D95D4E" stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
          {/* Clock tower crest */}
          <circle cx="90" cy="54" r="11" fill="#FFFDF8" stroke={INK} strokeWidth="2.4" />
          <path d="M90 48 V54 L94 57" stroke={INK} strokeWidth="2.2" strokeLinecap="round" fill="none" />
          {/* Red flag */}
          <line x1="90" y1="30" x2="90" y2="12" stroke={INK} strokeWidth="2.6" />
          <path d="M90 13 L110 19 L90 25 Z" fill="#F4C430" stroke={INK} strokeWidth="2.2" />
          {/* Windows & arched double doors */}
          {[38, 120].map((x) => (
            <g key={x}>
              <rect x={x} y="78" width="22" height="20" rx="3" fill="#9ED8FA" stroke={INK} strokeWidth="2.2" />
              <line x1={x + 11} y1="78" x2={x + 11} y2="98" stroke={INK} strokeWidth="2" />
              <rect x={x} y="106" width="22" height="18" rx="3" fill="#9ED8FA" stroke={INK} strokeWidth="2.2" />
            </g>
          ))}
          <path d="M74 136 V100 C74 90 106 90 106 100 V136 Z" fill="#B57442" stroke={INK} strokeWidth="2.6" />
          <line x1="90" y1="92" x2="90" y2="136" stroke={INK} strokeWidth="2.2" />
          {/* Mini student walking in */}
          <path d="M78 164 C78 148 96 148 96 164 Z" fill="#4D8CC2" stroke={INK} strokeWidth="2.2" />
          <ChibiHead cx={87} cy={138} r={12} />
          {/* Courtyard trees */}
          <circle cx="18" cy="110" r="18" fill="#63A85E" stroke={INK} strokeWidth="2.4" />
          <circle cx="164" cy="112" r="16" fill="#63A85E" stroke={INK} strokeWidth="2.4" />
        </svg>
      );

    case 'hospital':
      return (
        <svg viewBox="0 0 180 180" className="h-full w-full" aria-hidden="true">
          <SunnySkyBg />
          {/* Paved road */}
          <rect x="0" y="138" width="180" height="42" fill="#CBD5E1" stroke={INK} strokeWidth="2.4" />
          {/* Hospital main white-and-mint building */}
          <rect x="26" y="42" width="112" height="98" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2.8" />
          <rect x="22" y="36" width="120" height="12" rx="4" fill="#7CC4B8" stroke={INK} strokeWidth="2.5" />
          {/* Red medical cross sign */}
          <circle cx="82" cy="64" r="16" fill="#FFEAEA" stroke={INK} strokeWidth="2.4" />
          <path d="M77 53 H87 V59 H93 V69 H87 V75 H77 V69 H71 V59 H77 Z" fill="#E64A4A" stroke={INK} strokeWidth="2" />
          {/* Sunlit windows & glass entrance */}
          <rect x="36" y="88" width="22" height="18" rx="3" fill="#B6E3FF" stroke={INK} strokeWidth="2.2" />
          <rect x="106" y="88" width="22" height="18" rx="3" fill="#B6E3FF" stroke={INK} strokeWidth="2.2" />
          <rect x="66" y="102" width="32" height="38" rx="4" fill="#9ED8FA" stroke={INK} strokeWidth="2.5" />
          <line x1="82" y1="102" x2="82" y2="140" stroke={INK} strokeWidth="2.2" />
          {/* Cute parked ambulance on right */}
          <rect x="116" y="122" width="54" height="30" rx="7" fill="#FFFDF8" stroke={INK} strokeWidth="2.6" />
          <rect x="148" y="128" width="18" height="11" rx="3" fill="#9ED8FA" stroke={INK} strokeWidth="2" />
          <rect x="134" y="116" width="10" height="6" rx="2" fill="#E64A4A" stroke={INK} strokeWidth="2" />
          <path d="M128 131 H133 V135 H137 V140 H133 V144 H128 V140 H124 V135 H128 Z" fill="#E64A4A" />
          <circle cx="130" cy="154" r="7" fill="#475569" stroke={INK} strokeWidth="2.4" />
          <circle cx="158" cy="154" r="7" fill="#475569" stroke={INK} strokeWidth="2.4" />
        </svg>
      );

    case 'house':
      return (
        <svg viewBox="0 0 180 180" className="h-full w-full" aria-hidden="true">
          <SunnySkyBg />
          {/* Garden path */}
          <path d="M72 180 Q86 156 90 136 Q98 156 108 180 Z" fill="#F2D7B0" stroke={INK} strokeWidth="2.2" />
          {/* Chimney with puff */}
          <rect x="122" y="34" width="18" height="34" rx="2" fill="#C96F53" stroke={INK} strokeWidth="2.6" />
          <circle cx="132" cy="24" r="6" fill="#FFFFFF" opacity="0.9" />
          <circle cx="142" cy="16" r="8" fill="#FFFFFF" opacity="0.85" />
          {/* Cozy two-story cottage */}
          <rect x="34" y="72" width="112" height="68" rx="6" fill="#FFF4DC" stroke={INK} strokeWidth="2.8" />
          <path d="M22 76 L90 28 L158 76 Z" fill="#DF6B52" stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
          {/* Warm glowing windows */}
          <rect x="46" y="88" width="24" height="22" rx="4" fill="#FFE680" stroke={INK} strokeWidth="2.4" />
          <line x1="58" y1="88" x2="58" y2="110" stroke={INK} strokeWidth="2" />
          <line x1="46" y1="99" x2="70" y2="99" stroke={INK} strokeWidth="2" />
          <rect x="110" y="88" width="24" height="22" rx="4" fill="#FFE680" stroke={INK} strokeWidth="2.4" />
          <line x1="122" y1="88" x2="122" y2="110" stroke={INK} strokeWidth="2" />
          <line x1="110" y1="99" x2="134" y2="99" stroke={INK} strokeWidth="2" />
          {/* Wooden front door */}
          <path d="M78 140 V104 C78 96 102 96 102 104 V140 Z" fill="#B57242" stroke={INK} strokeWidth="2.6" />
          <circle cx="96" cy="122" r="2.6" fill="#FACC15" />
          {/* White picket fence & flowers */}
          {[14, 28, 42, 134, 148, 162].map((fx) => (
            <rect key={fx} x={fx} y="138" width="8" height="24" rx="2" fill="#FFFDF8" stroke={INK} strokeWidth="2" />
          ))}
          <circle cx="52" cy="158" r="5" fill="#F472B6" stroke={INK} strokeWidth="1.8" />
          <circle cx="128" cy="158" r="5" fill="#FACC15" stroke={INK} strokeWidth="1.8" />
        </svg>
      );

    case 'food':
      return (
        <svg viewBox="0 0 180 180" className="h-full w-full" aria-hidden="true">
          <SunlitRoomBg />
          {/* Happy chibi kid behind table */}
          <path d="M62 126 C64 96 76 92 90 92 C104 92 116 96 118 126 Z" fill="#F9C74F" stroke={INK} strokeWidth="2.6" />
          <ChibiHead cx={90} cy={62} r={26} />
          {/* Dining table */}
          <rect x="8" y="114" width="164" height="66" rx="8" fill="#D99B66" stroke={INK} strokeWidth="2.8" />
          {/* Steaming rice bowl */}
          <path d="M32 132 C34 114 68 114 70 132 Z" fill="#FFFDF8" stroke={INK} strokeWidth="2.4" />
          <path d="M26 132 H76 C74 156 62 162 51 162 C40 162 28 156 26 132 Z" fill="#5C9EAD" stroke={INK} strokeWidth="2.6" />
          {/* Plate of golden dumplings */}
          <ellipse cx="126" cy="144" rx="34" ry="15" fill="#FFFDF8" stroke={INK} strokeWidth="2.6" />
          <path d="M104 142 Q114 126 124 142 Z" fill="#FCE1A6" stroke={INK} strokeWidth="2.2" />
          <path d="M120 144 Q130 128 140 144 Z" fill="#FCE1A6" stroke={INK} strokeWidth="2.2" />
          <path d="M132 138 Q142 124 150 138 Z" fill="#FCE1A6" stroke={INK} strokeWidth="2.2" />
          {/* Chopsticks held by hand */}
          <line x1="106" y1="104" x2="128" y2="132" stroke={INK} strokeWidth="3" strokeLinecap="round" />
          <line x1="112" y1="101" x2="134" y2="129" stroke={INK} strokeWidth="3" strokeLinecap="round" />
          <circle cx="110" cy="106" r="7" fill="#FFE5CC" stroke={INK} strokeWidth="2.2" />
          {/* Steam wisps */}
          <path d="M44 110 Q40 102 46 96" stroke="#FFFFFF" strokeWidth="2.6" fill="none" strokeLinecap="round" />
          <path d="M58 108 Q54 100 60 94" stroke="#FFFFFF" strokeWidth="2.6" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'fruit':
      return (
        <svg viewBox="0 0 180 180" className="h-full w-full" aria-hidden="true">
          <SunlitRoomBg />
          {/* Happy chibi child next to fruit basket */}
          <path d="M22 134 C24 102 36 96 50 96 C64 96 76 102 78 134 Z" fill="#7AC16B" stroke={INK} strokeWidth="2.6" />
          <ChibiHead cx={50} cy={68} r={24} />
          {/* Sunlit table */}
          <rect x="6" y="124" width="168" height="56" rx="8" fill="#E0A96D" stroke={INK} strokeWidth="2.8" />
          {/* Overflowing fruit basket */}
          {/* Watermelon slice */}
          <path d="M98 118 A32 32 0 0 1 154 118 Z" fill="#63A85E" stroke={INK} strokeWidth="2.4" />
          <path d="M104 118 A26 26 0 0 1 148 118 Z" fill="#F25C66" stroke={INK} strokeWidth="2" />
          {/* Bananas */}
          <path d="M84 114 Q74 96 92 86 Q88 102 98 114 Z" fill="#FFE066" stroke={INK} strokeWidth="2.4" />
          {/* Red glossy apple */}
          <circle cx="106" cy="118" r="16" fill="#EB5757" stroke={INK} strokeWidth="2.6" />
          <path d="M106 102 C110 92 118 94 116 102" fill="#63A85E" stroke={INK} strokeWidth="2" />
          {/* Purple grapes */}
          {[[136, 114], [146, 116], [141, 124], [130, 124], [150, 126]].map(([gx, gy], i) => (
            <circle key={i} cx={gx} cy={gy} r="7" fill="#8B5CF6" stroke={INK} strokeWidth="2" />
          ))}
          {/* Woven basket */}
          <path d="M78 124 H162 L152 162 H88 Z" fill="#C98A4B" stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
          <line x1="84" y1="138" x2="156" y2="138" stroke={INK} strokeWidth="2" />
          <line x1="88" y1="150" x2="152" y2="150" stroke={INK} strokeWidth="2" />
        </svg>
      );

    case 'subway':
      return (
        <svg viewBox="0 0 180 180" className="h-full w-full" aria-hidden="true">
          {/* Bright metro station interior */}
          <rect width="180" height="180" fill="#EBF4FC" />
          <rect x="0" y="0" width="180" height="30" fill="#CBDCEB" stroke={INK} strokeWidth="2.2" />
          {/* Station ceiling lights */}
          <rect x="24" y="10" width="44" height="8" rx="4" fill="#FFF7C8" stroke={INK} strokeWidth="2" />
          <rect x="112" y="10" width="44" height="8" rx="4" fill="#FFF7C8" stroke={INK} strokeWidth="2" />
          {/* Platform floor & yellow safety line */}
          <rect x="0" y="128" width="180" height="52" fill="#E2E8F0" stroke={INK} strokeWidth="2.4" />
          <rect x="0" y="134" width="180" height="9" fill="#FACC15" stroke={INK} strokeWidth="2" />
          {/* Sleek subway train pulling in */}
          <rect x="64" y="46" width="114" height="78" rx="14" fill="#FFFFFF" stroke={INK} strokeWidth="2.8" />
          <rect x="64" y="96" width="114" height="14" fill="#7C3AED" />
          <rect x="74" y="58" width="32" height="30" rx="6" fill="#9ED8FA" stroke={INK} strokeWidth="2.4" />
          <rect x="116" y="58" width="28" height="30" rx="5" fill="#9ED8FA" stroke={INK} strokeWidth="2.4" />
          <rect x="152" y="58" width="24" height="30" rx="5" fill="#9ED8FA" stroke={INK} strokeWidth="2.4" />
          <circle cx="80" cy="116" r="5" fill="#FACC15" stroke={INK} strokeWidth="2" />
          {/* Waiting chibi commuter with backpack */}
          <rect x="14" y="104" width="26" height="30" rx="8" fill="#F29B4B" stroke={INK} strokeWidth="2.4" />
          <path d="M22 152 C22 118 50 118 50 152 Z" fill="#4D8CC2" stroke={INK} strokeWidth="2.5" />
          <ChibiHead cx={36} cy={92} r={20} />
        </svg>
      );

    case 'vehicle':
      return (
        <svg viewBox="0 0 180 180" className="h-full w-full" aria-hidden="true">
          <SunnySkyBg />
          {/* Tree-lined street */}
          <circle cx="24" cy="96" r="20" fill="#63A85E" stroke={INK} strokeWidth="2.4" />
          <circle cx="158" cy="94" r="22" fill="#63A85E" stroke={INK} strokeWidth="2.4" />
          <rect x="0" y="126" width="180" height="54" fill="#64748B" stroke={INK} strokeWidth="2.4" />
          <line x1="16" y1="154" x2="54" y2="154" stroke="#FACC15" strokeWidth="4" strokeLinecap="round" />
          <line x1="74" y1="154" x2="112" y2="154" stroke="#FACC15" strokeWidth="4" strokeLinecap="round" />
          <line x1="132" y1="154" x2="168" y2="154" stroke="#FACC15" strokeWidth="4" strokeLinecap="round" />
          {/* Cute bright yellow car with smiling chibi driver */}
          <path d="M30 116 L48 78 H128 L148 116 Z" fill="#9ED8FA" stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
          <ChibiHead cx={90} cy={98} r={16} />
          <rect x="20" y="112" width="140" height="34" rx="14" fill="#FACC15" stroke={INK} strokeWidth="2.8" />
          <rect x="24" y="124" width="14" height="8" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <rect x="142" y="124" width="14" height="8" rx="4" fill="#EF4444" stroke={INK} strokeWidth="2" />
          <circle cx="52" cy="146" r="14" fill="#334155" stroke={INK} strokeWidth="2.8" />
          <circle cx="52" cy="146" r="6" fill="#E2E8F0" />
          <circle cx="128" cy="146" r="14" fill="#334155" stroke={INK} strokeWidth="2.8" />
          <circle cx="128" cy="146" r="6" fill="#E2E8F0" />
        </svg>
      );

    case 'plane':
      return (
        <svg viewBox="0 0 180 180" className="h-full w-full" aria-hidden="true">
          {/* Bright sky outside airport window */}
          <rect width="180" height="180" fill="#A6DCFF" />
          <path d="M14 54 Q28 38 48 46 Q60 36 72 52 L12 52 Z" fill="#FFFFFF" opacity="0.92" />
          <path d="M110 88 Q124 72 146 80 Q160 72 172 88 L108 88 Z" fill="#FFFFFF" opacity="0.9" />
          {/* Sleek airplane soaring up */}
          <g transform="rotate(-18 96 62)">
            <ellipse cx="96" cy="60" rx="52" ry="13" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
            <path d="M84 56 L62 24 L82 26 L104 56 Z" fill="#60A5FA" stroke={INK} strokeWidth="2.4" />
            <path d="M88 66 L70 92 L86 90 L108 66 Z" fill="#60A5FA" stroke={INK} strokeWidth="2.4" />
            <path d="M46 58 L38 38 L52 40 L60 56 Z" fill="#FACC15" stroke={INK} strokeWidth="2.2" />
            {[74, 88, 102, 116].map((wx) => (
              <circle key={wx} cx={wx} cy="58" r="3" fill="#93C5FD" stroke={INK} strokeWidth="1.4" />
            ))}
          </g>
          {/* Airport window sill & happy traveler with suitcase */}
          <rect x="0" y="120" width="180" height="60" fill="#F6E6CA" stroke={INK} strokeWidth="2.6" />
          <rect x="118" y="128" width="38" height="44" rx="6" fill="#7C3AED" stroke={INK} strokeWidth="2.6" />
          <path d="M128 128 V116 H146 V128" fill="none" stroke={INK} strokeWidth="2.6" />
          <path d="M40 174 C42 138 78 138 80 174 Z" fill="#F9C74F" stroke={INK} strokeWidth="2.6" />
          <ChibiHead cx={60} cy={120} r={21} />
        </svg>
      );

    case 'map':
      return (
        <svg viewBox="0 0 180 180" className="h-full w-full" aria-hidden="true">
          <SunnySkyBg />
          {/* Park bench */}
          <rect x="12" y="120" width="156" height="14" rx="4" fill="#C98A4B" stroke={INK} strokeWidth="2.4" />
          {/* Excited chibi explorer holding folded map */}
          <path d="M62 146 C64 108 116 108 118 146 Z" fill="#63A85E" stroke={INK} strokeWidth="2.6" />
          <ChibiHead cx={90} cy={72} r={24} />
          {/* Large colorful folded map */}
          <polygon points="24,108 68,98 68,162 24,170" fill="#FFFDF5" stroke={INK} strokeWidth="2.6" />
          <polygon points="68,98 112,108 112,170 68,162" fill="#F4F9E9" stroke={INK} strokeWidth="2.6" />
          <polygon points="112,108 156,98 156,162 112,170" fill="#FFFDF5" stroke={INK} strokeWidth="2.6" />
          {/* River & dotted travel trail + red map pin */}
          <path d="M36 150 Q72 132 100 144 T140 124" fill="none" stroke="#3B9E7A" strokeWidth="3.5" strokeDasharray="6 5" strokeLinecap="round" />
          <path d="M138 126 C138 126 128 112 128 104 A10 10 0 1 1 148 104 C148 112 138 126 138 126 Z" fill="#EF4444" stroke={INK} strokeWidth="2.2" />
          <circle cx="138" cy="104" r="3.5" fill="#FFFFFF" />
        </svg>
      );

    case 'direction':
      return (
        <svg viewBox="0 0 180 180" className="h-full w-full" aria-hidden="true">
          <SunnySkyBg />
          {/* Crossroads path */}
          <path d="M0 150 Q90 130 180 150 L180 180 L0 180 Z" fill="#E8D3B0" stroke={INK} strokeWidth="2.4" />
          {/* Wooden directional signpost */}
          <rect x="86" y="34" width="12" height="118" rx="4" fill="#B57242" stroke={INK} strokeWidth="2.6" />
          <path d="M32 48 H108 L124 60 L108 72 H32 Z" fill="#FACC15" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
          <path d="M150 82 H74 L58 94 L74 106 H150 Z" fill="#7C3AED" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
          <path d="M48 60 H102" stroke={INK} strokeWidth="3" strokeLinecap="round" />
          <path d="M80 94 H134" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
          {/* Curious chibi traveler looking up */}
          <path d="M116 172 C118 140 152 140 154 172 Z" fill="#4D8CC2" stroke={INK} strokeWidth="2.6" />
          <ChibiHead cx={135} cy={122} r={20} eyesOpen />
        </svg>
      );

    case 'clothes':
      return (
        <svg viewBox="0 0 180 180" className="h-full w-full" aria-hidden="true">
          <SunlitRoomBg />
          {/* Wooden boutique clothing rack */}
          <line x1="18" y1="36" x2="108" y2="36" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
          <line x1="22" y1="36" x2="22" y2="148" stroke={INK} strokeWidth="3" />
          <line x1="104" y1="36" x2="104" y2="148" stroke={INK} strokeWidth="3" />
          {/* Hanging colorful garments */}
          <path d="M30 48 L48 48 L52 96 L26 96 Z" fill="#F472B6" stroke={INK} strokeWidth="2.4" />
          <path d="M56 48 L74 48 L78 102 L52 102 Z" fill="#60A5FA" stroke={INK} strokeWidth="2.4" />
          <path d="M80 48 L96 48 L98 92 L78 92 Z" fill="#FACC15" stroke={INK} strokeWidth="2.4" />
          {/* Joyful chibi holding folded sweater */}
          <path d="M98 160 C100 120 144 120 146 160 Z" fill="#A78BFA" stroke={INK} strokeWidth="2.6" />
          <ChibiHead cx={122} cy={88} r={23} />
          <rect x="96" y="122" width="48" height="22" rx="6" fill="#63A85E" stroke={INK} strokeWidth="2.6" />
          <circle cx="96" cy="133" r="6" fill="#FFE5CC" stroke={INK} strokeWidth="2.2" />
          <circle cx="144" cy="133" r="6" fill="#FFE5CC" stroke={INK} strokeWidth="2.2" />
        </svg>
      );

    case 'phone':
      return (
        <svg viewBox="0 0 180 180" className="h-full w-full" aria-hidden="true">
          <SunlitRoomBg />
          {/* Cozy purple sofa */}
          <rect x="16" y="96" width="148" height="66" rx="16" fill="#A78BFA" stroke={INK} strokeWidth="2.8" />
          <rect x="10" y="114" width="24" height="48" rx="8" fill="#8B5CF6" stroke={INK} strokeWidth="2.6" />
          <rect x="146" y="114" width="24" height="48" rx="8" fill="#8B5CF6" stroke={INK} strokeWidth="2.6" />
          {/* Smiling chibi on sofa holding smartphone */}
          <path d="M58 158 C60 118 112 118 114 158 Z" fill="#FACC15" stroke={INK} strokeWidth="2.6" />
          <ChibiHead cx={86} cy={84} r={24} />
          {/* Smartphone with floating chat bubbles */}
          <rect x="98" y="106" width="28" height="44" rx="6" fill="#1E293B" stroke={INK} strokeWidth="2.6" />
          <rect x="102" y="112" width="20" height="32" rx="3" fill="#93C5FD" />
          <rect x="116" y="72" width="38" height="22" rx="10" fill="#FEF08A" stroke={INK} strokeWidth="2.2" />
          <rect x="24" y="60" width="34" height="20" rx="9" fill="#FBCFE8" stroke={INK} strokeWidth="2.2" />
        </svg>
      );

    case 'sport':
      return (
        <svg viewBox="0 0 180 180" className="h-full w-full" aria-hidden="true">
          <SunnySkyBg />
          {/* Red park running track */}
          <path d="M0 132 Q90 116 180 136 L180 180 L0 180 Z" fill="#E07A5F" stroke={INK} strokeWidth="2.4" />
          <path d="M0 156 Q90 142 180 160" fill="none" stroke="#FFFDF8" strokeWidth="2.6" strokeDasharray="10 8" />
          {/* Park trees */}
          <circle cx="24" cy="94" r="22" fill="#63A85E" stroke={INK} strokeWidth="2.4" />
          <circle cx="156" cy="96" r="20" fill="#63A85E" stroke={INK} strokeWidth="2.4" />
          {/* Energetic chibi jogger */}
          <path d="M72 132 L54 156" stroke="#3B82F6" strokeWidth="10" strokeLinecap="round" />
          <path d="M98 132 L118 152" stroke="#3B82F6" strokeWidth="10" strokeLinecap="round" />
          <ellipse cx="50" cy="158" rx="11" ry="6" fill="#FACC15" stroke={INK} strokeWidth="2.4" />
          <ellipse cx="122" cy="154" rx="11" ry="6" fill="#FACC15" stroke={INK} strokeWidth="2.4" />
          <path d="M68 134 C68 100 108 100 108 134 Z" fill="#38BDF8" stroke={INK} strokeWidth="2.6" />
          <ChibiHead cx={88} cy={74} r={24} />
          {/* Sweatband */}
          <path d="M66 64 Q88 56 110 64" fill="none" stroke="#FACC15" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );

    case 'nature':
      return (
        <svg viewBox="0 0 180 180" className="h-full w-full" aria-hidden="true">
          <rect width="180" height="180" fill="#B6E3FF" />
          <circle cx="146" cy="30" r="16" fill="#FFE066" stroke={INK} strokeWidth="2.2" />
          {/* Distant peaks */}
          <polygon points="-10,126 52,46 116,126" fill="#69A874" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
          <polygon points="74,126 134,56 190,126" fill="#52915E" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
          {/* Sparkling blue river */}
          <path d="M0 126 Q64 114 180 126 L180 180 L0 180 Z" fill="#8CD076" stroke={INK} strokeWidth="2.4" />
          <path d="M94 122 Q74 146 110 180 H148 Q112 146 120 122 Z" fill="#60BDF8" stroke={INK} strokeWidth="2.2" />
          {/* Pine trees & wildflowers */}
          <polygon points="22,134 36,94 50,134" fill="#3B8254" stroke={INK} strokeWidth="2.4" />
          <circle cx="28" cy="156" r="5" fill="#F472B6" stroke={INK} strokeWidth="1.8" />
          <circle cx="44" cy="162" r="5" fill="#FACC15" stroke={INK} strokeWidth="1.8" />
          {/* Happy chibi hiker */}
          <path d="M52 168 C54 136 86 136 88 168 Z" fill="#F29B4B" stroke={INK} strokeWidth="2.6" />
          <ChibiHead cx={70} cy={118} r={20} />
        </svg>
      );

    case 'sun':
      return (
        <svg viewBox="0 0 180 180" className="h-full w-full" aria-hidden="true">
          <rect width="180" height="180" fill="#BAE6FD" />
          {/* Radiant golden sun with rays */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line
              key={deg}
              x1="90"
              y1="44"
              x2="90"
              y2="10"
              transform={`rotate(${deg} 90 44)`}
              stroke="#FACC15"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
          ))}
          <circle cx="90" cy="44" r="22" fill="#FDE047" stroke={INK} strokeWidth="2.6" />
          {/* Sunny flower meadow */}
          <path d="M0 128 Q90 108 180 128 L180 180 L0 180 Z" fill="#8CD076" stroke={INK} strokeWidth="2.4" />
          {[22, 46, 134, 158].map((fx) => (
            <circle key={fx} cx={fx} cy="154" r="6" fill="#FDE047" stroke={INK} strokeWidth="2" />
          ))}
          {/* Beaming chibi stretching arms in sunshine */}
          <path d="M62 126 L44 104" stroke="#FFE5CC" strokeWidth="9" strokeLinecap="round" />
          <path d="M118 126 L136 104" stroke="#FFE5CC" strokeWidth="9" strokeLinecap="round" />
          <path d="M66 168 C68 126 112 126 114 168 Z" fill="#F9C74F" stroke={INK} strokeWidth="2.6" />
          <ChibiHead cx={90} cy={104} r={23} />
        </svg>
      );

    case 'moon':
      return (
        <svg viewBox="0 0 180 180" className="h-full w-full" aria-hidden="true">
          {/* Deep starry night window */}
          <rect width="180" height="180" fill="#3B355C" />
          <rect x="20" y="16" width="140" height="110" rx="8" fill="#1E1B4B" stroke={INK} strokeWidth="3" />
          {/* Glowing golden crescent moon & stars */}
          <path d="M118 32 A24 24 0 1 0 144 68 A19 19 0 1 1 118 32 Z" fill="#FDE047" stroke={INK} strokeWidth="2.2" />
          {[[46, 38], [76, 30], [60, 62], [142, 34]].map(([sx, sy], i) => (
            <circle key={i} cx={sx} cy={sy} r="3" fill="#FEF08A" />
          ))}
          {/* Quiet dark rooftops */}
          <path d="M22 124 L48 96 L74 124 L104 92 L134 124 L158 106 V124 Z" fill="#312E81" />
          {/* Window sill & chibi in cozy pajamas gazing out */}
          <rect x="10" y="122" width="160" height="58" fill="#D9A773" stroke={INK} strokeWidth="2.8" />
          <path d="M56 176 C58 136 108 136 110 176 Z" fill="#A78BFA" stroke={INK} strokeWidth="2.6" />
          <ChibiHead cx={83} cy={118} r={22} happy={false} />
        </svg>
      );

    case 'idea':
      return (
        <svg viewBox="0 0 180 180" className="h-full w-full" aria-hidden="true">
          <SunlitRoomBg />
          {/* Radiant golden lightbulb */}
          <circle cx="90" cy="34" r="24" fill="#FEF08A" opacity="0.65" />
          <path d="M90 14 C78 14 72 22 72 32 C72 40 78 44 80 50 H100 C102 44 108 40 108 32 C108 22 102 14 90 14 Z" fill="#FACC15" stroke={INK} strokeWidth="2.6" />
          <rect x="82" y="50" width="16" height="8" rx="3" fill="#94A3B8" stroke={INK} strokeWidth="2.2" />
          {/* Excited chibi having a eureka moment */}
          <path d="M62 152 C64 116 116 116 118 152 Z" fill="#7C3AED" stroke={INK} strokeWidth="2.6" />
          <ChibiHead cx={90} cy={94} r={24} eyesOpen />
          {/* Desk with open book */}
          <rect x="14" y="146" width="152" height="34" rx="6" fill="#D99B66" stroke={INK} strokeWidth="2.6" />
          <rect x="52" y="140" width="76" height="14" rx="3" fill="#FFFDF8" stroke={INK} strokeWidth="2.2" />
        </svg>
      );

    case 'museum':
      return (
        <svg viewBox="0 0 180 180" className="h-full w-full" aria-hidden="true">
          {/* Grand sunlit museum gallery */}
          <rect width="180" height="180" fill="#F8EEDB" />
          <rect x="0" y="136" width="180" height="44" fill="#D4A373" stroke={INK} strokeWidth="2.4" />
          {/* Framed gallery artwork */}
          <rect x="16" y="20" width="54" height="46" rx="4" fill="#E0A96D" stroke={INK} strokeWidth="2.6" />
          <rect x="22" y="26" width="42" height="34" fill="#BFE7FF" stroke={INK} strokeWidth="2" />
          <path d="M22 52 L36 38 L50 52 L64 42 V60 H22 Z" fill="#63A85E" />
          {/* Porcelain vase on pedestal */}
          <rect x="108" y="92" width="44" height="48" rx="4" fill="#FFFDF8" stroke={INK} strokeWidth="2.6" />
          <ellipse cx="130" cy="68" rx="16" ry="22" fill="#E0F2FE" stroke={INK} strokeWidth="2.6" />
          <rect x="122" y="42" width="16" height="10" rx="3" fill="#60A5FA" stroke={INK} strokeWidth="2.2" />
          <path d="M118 68 Q130 60 142 68" fill="none" stroke="#2563EB" strokeWidth="2.5" />
          {/* Amazed chibi museum visitor */}
          <path d="M40 166 C42 132 82 132 84 166 Z" fill="#63A85E" stroke={INK} strokeWidth="2.6" />
          <ChibiHead cx={62} cy={114} r={22} eyesOpen />
        </svg>
      );

    case 'numbers':
      return (
        <svg viewBox="0 0 180 180" className="h-full w-full" aria-hidden="true">
          <SunlitRoomBg />
          {/* Happy chibi child behind colorful counting blocks */}
          <path d="M60 132 C62 100 118 100 120 132 Z" fill="#38BDF8" stroke={INK} strokeWidth="2.6" />
          <ChibiHead cx={90} cy={70} r={24} />
          {/* Wooden table */}
          <rect x="10" y="122" width="160" height="58" rx="8" fill="#D99B66" stroke={INK} strokeWidth="2.8" />
          {/* Colorful wooden counting blocks */}
          <rect x="26" y="128" width="34" height="34" rx="6" fill="#FACC15" stroke={INK} strokeWidth="2.6" />
          <text x="43" y="152" textAnchor="middle" fontSize="22" fontWeight="800" fill={INK}>1</text>
          <rect x="72" y="128" width="34" height="34" rx="6" fill="#A78BFA" stroke={INK} strokeWidth="2.6" />
          <text x="89" y="152" textAnchor="middle" fontSize="22" fontWeight="800" fill="#FFFFFF">2</text>
          <rect x="118" y="128" width="34" height="34" rx="6" fill="#F472B6" stroke={INK} strokeWidth="2.6" />
          <text x="135" y="152" textAnchor="middle" fontSize="22" fontWeight="800" fill="#FFFFFF">3</text>
        </svg>
      );

    case 'scale':
      return (
        <svg viewBox="0 0 180 180" className="h-full w-full" aria-hidden="true">
          <SunlitRoomBg />
          {/* Shop counter */}
          <rect x="10" y="126" width="160" height="54" rx="8" fill="#D99B66" stroke={INK} strokeWidth="2.8" />
          {/* Thoughtful chibi behind counter */}
          <path d="M20 128 C22 100 58 100 60 128 Z" fill="#7C3AED" stroke={INK} strokeWidth="2.5" />
          <ChibiHead cx={40} cy={78} r={20} eyesOpen />
          {/* Classic brass two-pan balance scale */}
          <rect x="92" y="138" width="52" height="12" rx="5" fill="#C98A4B" stroke={INK} strokeWidth="2.5" />
          <rect x="114" y="64" width="8" height="74" rx="3" fill="#FACC15" stroke={INK} strokeWidth="2.5" />
          <line x1="74" y1="74" x2="162" y2="74" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
          <line x1="80" y1="74" x2="80" y2="110" stroke={INK} strokeWidth="2.2" />
          <line x1="156" y1="74" x2="156" y2="110" stroke={INK} strokeWidth="2.2" />
          <path d="M64 110 H96 C94 122 66 122 64 110 Z" fill="#FDE047" stroke={INK} strokeWidth="2.4" />
          <path d="M140 110 H172 C170 122 142 122 140 110 Z" fill="#FDE047" stroke={INK} strokeWidth="2.4" />
          <rect x="72" y="96" width="16" height="14" rx="3" fill="#F472B6" stroke={INK} strokeWidth="2" />
          <rect x="148" y="96" width="16" height="14" rx="3" fill="#60A5FA" stroke={INK} strokeWidth="2" />
        </svg>
      );

    case 'question':
    default:
      return (
        <svg viewBox="0 0 180 180" className="h-full w-full" aria-hidden="true">
          <SunlitRoomBg />
          {/* Bookshelf in background */}
          <rect x="10" y="24" width="52" height="108" rx="4" fill="#C98A4B" stroke={INK} strokeWidth="2.5" />
          <rect x="16" y="34" width="10" height="24" fill="#60A5FA" stroke={INK} strokeWidth="1.8" />
          <rect x="28" y="34" width="10" height="24" fill="#F472B6" stroke={INK} strokeWidth="1.8" />
          <rect x="40" y="34" width="12" height="24" fill="#FACC15" stroke={INK} strokeWidth="1.8" />
          {/* Floating yellow question mark badge */}
          <circle cx="132" cy="40" r="20" fill="#FACC15" stroke={INK} strokeWidth="2.6" />
          <text x="132" y="49" textAnchor="middle" fontSize="26" fontWeight="900" fill={INK}>?</text>
          {/* Curious chibi tilting head */}
          <path d="M64 164 C66 122 114 122 116 164 Z" fill="#F9C74F" stroke={INK} strokeWidth="2.6" />
          <ChibiHead cx={90} cy={92} r={25} eyesOpen happy={false} />
        </svg>
      );
  }
}

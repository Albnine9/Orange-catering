export default function OrangeLogo({ size = 'normal', className = '' }) {
  const sizes = { large: 1, normal: 0.68, small: 0.48 }
  const scale = sizes[size] || 0.68
  const W = 380, H = 130

  return (
    <div className={className} style={{ display: 'inline-flex', alignItems: 'center' }}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: `${W * scale}px`, height: `${H * scale}px`, overflow: 'visible' }}
        aria-label="Orange Professional Catering"
      >
        <defs>
          {/* Orange fruit gradient - rich, realistic */}
          <radialGradient id="og-fruit" cx="38%" cy="38%" r="62%">
            <stop offset="0%" stopColor="#FFD580" />
            <stop offset="30%" stopColor="#F48C06" />
            <stop offset="70%" stopColor="#E85D04" />
            <stop offset="100%" stopColor="#A63200" />
          </radialGradient>
          {/* Shine on fruit */}
          <radialGradient id="og-shine" cx="32%" cy="28%" r="38%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.5)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </radialGradient>
          {/* Shadow at bottom of fruit */}
          <radialGradient id="og-shadow" cx="50%" cy="90%" r="45%">
            <stop offset="0%" stopColor="rgba(100,30,0,0.4)" />
            <stop offset="100%" stopColor="rgba(100,30,0,0)" />
          </radialGradient>
          <filter id="og-drop" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor="#8B3A00" floodOpacity="0.28" />
          </filter>
          <filter id="og-hat-drop" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#5C2800" floodOpacity="0.3" />
          </filter>
        </defs>

        {/* ═══════════════════════════════
            ORANGE FRUIT — the "O"
        ════════════════════════════════ */}
        <g filter="url(#og-drop)">
          {/* Main body */}
          <ellipse cx="44" cy="74" rx="37" ry="36" fill="url(#og-fruit)" />
          {/* Texture segments — subtle lines radiating from center */}
          <path d="M44 38 Q56 56 56 74 Q56 92 44 110" stroke="rgba(160,55,0,0.22)" strokeWidth="1.3" fill="none" />
          <path d="M44 38 Q32 56 32 74 Q32 92 44 110" stroke="rgba(160,55,0,0.22)" strokeWidth="1.3" fill="none" />
          <path d="M7 74 Q26 62 44 60 Q62 62 81 74" stroke="rgba(160,55,0,0.15)" strokeWidth="1" fill="none" />
          <path d="M7 74 Q26 86 44 88 Q62 86 81 74" stroke="rgba(160,55,0,0.12)" strokeWidth="1" fill="none" />
          {/* Dimple at top */}
          <ellipse cx="44" cy="40" rx="5" ry="3" fill="rgba(120,40,0,0.25)" />
          {/* Shine */}
          <ellipse cx="44" cy="74" rx="37" ry="36" fill="url(#og-shine)" />
          {/* Shadow bottom */}
          <ellipse cx="44" cy="74" rx="37" ry="36" fill="url(#og-shadow)" />

          {/* Leaf — bottom LEFT of fruit, curving outward */}
          <path d="M20 100 Q10 112 18 118 Q26 112 28 100 Z" fill="#4CAF50" />
          <path d="M20 100 Q22 112 18 118" stroke="#2E7D32" strokeWidth="0.8" fill="none" />
          {/* Small stem */}
          <path d="M44 39 Q44 34 43 30" stroke="#6D4C41" strokeWidth="1.8" strokeLinecap="round" fill="none" />
          {/* Tiny leaf at stem top */}
          <path d="M43 30 Q38 24 42 22 Q44 27 43 30" fill="#4CAF50" />
        </g>

        {/* ═══════════════════════════════
            "RANGE" TEXT
        ════════════════════════════════ */}
        <text
          x="88"
          y="90"
          fontFamily="'Playfair Display', Georgia, serif"
          fontSize="72"
          fontWeight="900"
          fill="#3D1C02"
          letterSpacing="-1"
        >
          RANGE
        </text>

        {/* ═══════════════════════════════
            CHEF HAT — on top of the "R"
        ════════════════════════════════ */}
        <g filter="url(#og-hat-drop)">
          {/* Hat brim band */}
          <rect x="88" y="14" width="46" height="9" rx="3.5" fill="#F5F0E8" stroke="#DDD0B8" strokeWidth="0.8" />
          {/* Left side puff */}
          <ellipse cx="96" cy="12" rx="9" ry="11" fill="#FAFAF5" stroke="#DDD0B8" strokeWidth="0.7" />
          {/* Right side puff */}
          <ellipse cx="126" cy="12" rx="9" ry="11" fill="#FAFAF5" stroke="#DDD0B8" strokeWidth="0.7" />
          {/* Main center puff — tallest */}
          <ellipse cx="111" cy="8" rx="16" ry="14" fill="#FFFFFF" stroke="#DDD0B8" strokeWidth="0.8" />
          {/* Highlight on hat */}
          <ellipse cx="105" cy="5" rx="7" ry="5" fill="rgba(255,255,255,0.7)" />
        </g>

        {/* ═══════════════════════════════
            "PROFESSIONAL CATERING" subtitle
            — spans full logo width
        ════════════════════════════════ */}
        <text
          x="88"
          y="108"
          fontFamily="'DM Sans', system-ui, sans-serif"
          fontSize="12.5"
          fontWeight="600"
          fill="#E85D04"
          letterSpacing="6.8"
        >
          PROFESSIONAL CATERING
        </text>

        {/* ═══════════════════════════════
            FORK & SPOON crossing at bottom
        ════════════════════════════════ */}
        <g opacity="0.75">
          {/* Left fork — tilted right */}
          <g transform="translate(148, 118) rotate(-28)">
            {/* Handle */}
            <rect x="-2" y="0" width="4" height="22" rx="2" fill="#C84B11" />
            {/* Neck */}
            <rect x="-1.5" y="-6" width="3" height="8" rx="1" fill="#C84B11" />
            {/* Tines */}
            <rect x="-4" y="-18" width="1.8" height="13" rx="0.9" fill="#C84B11" />
            <rect x="-1.2" y="-18" width="1.8" height="13" rx="0.9" fill="#C84B11" />
            <rect x="1.6" y="-18" width="1.8" height="13" rx="0.9" fill="#C84B11" />
          </g>

          {/* Right spoon — tilted left */}
          <g transform="translate(172, 118) rotate(28)">
            {/* Handle */}
            <rect x="-2" y="0" width="4" height="22" rx="2" fill="#C84B11" />
            {/* Neck */}
            <rect x="-1.5" y="-6" width="3" height="8" rx="1" fill="#C84B11" />
            {/* Spoon bowl */}
            <ellipse cx="0" cy="-14" rx="5.5" ry="7" fill="#C84B11" />
            <ellipse cx="0" cy="-14" rx="3.5" ry="5" fill="#E85D04" opacity="0.5" />
          </g>

          {/* Small diamond where they cross */}
          <rect x="158" y="116" width="5" height="5" rx="1" fill="#F48C06" transform="rotate(45 160 118)" />
        </g>
      </svg>
    </div>
  )
}

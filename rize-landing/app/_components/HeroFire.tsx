/**
 * The live campfire that burns on the centre phone of the hero fan. Pure SVG
 * plus CSS keyframes, so it costs no JavaScript.
 */
export function HeroFire() {
  return (
    <svg
      className="fire"
      viewBox="0 0 390 844"
      preserveAspectRatio="xMidYMin slice"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="fgl">
          <stop offset="0" stopColor="#FFA050" stopOpacity=".55" />
          <stop offset="1" stopColor="#FFA050" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g transform="translate(112,548) scale(1.0) translate(-30,-60)">
        <circle className="sf-g" cx="30" cy="36" r="34" fill="url(#fgl)" />
        <rect
          x="8"
          y="50"
          width="44"
          height="8"
          rx="4"
          fill="#6A4126"
          transform="rotate(-12 30 54)"
        />
        <rect
          x="8"
          y="50"
          width="44"
          height="8"
          rx="4"
          fill="#5A3620"
          transform="rotate(12 30 54)"
        />
        <path
          className="sf-o"
          d="M30 0 C40 14 52 22 50 38 C48 50 40 56 30 56 C20 56 12 50 10 38 C8 26 18 20 22 10 C24 18 27 20 30 22 C29 14 28 8 30 0Z"
          fill="#FF8C2E"
        />
        <path
          className="sf-i"
          d="M30 16 C36 24 42 30 41 40 C40 48 36 52 30 52 C24 52 20 48 19 40 C18 33 23 28 30 16Z"
          fill="#FFD36B"
        />
        <circle className="sf-e sf-e1" cx="24" cy="14" r="1.6" fill="#FFD36B" />
        <circle className="sf-e sf-e2" cx="34" cy="14" r="1.6" fill="#FFD36B" />
        <circle className="sf-e sf-e3" cx="29" cy="14" r="1.6" fill="#FFD36B" />
        <text
          x="30"
          y="47"
          textAnchor="middle"
          fontSize="17"
          fontWeight="900"
          fill="#7A3A10"
        >
          81
        </text>
      </g>
    </svg>
  );
}

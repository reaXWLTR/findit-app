/** Findit brand logo — pure SVG, no external assets */
const FinditLogo = ({ size = 36 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <circle cx="46" cy="44" r="31" stroke="#5bc4e8" strokeWidth="8" fill="none" />
    <line x1="68" y1="66" x2="87" y2="85" stroke="#5bc4e8" strokeWidth="9" strokeLinecap="round" />
    <path
      d="M46 17 C33 17 23 27 23 40 C23 55 46 71 46 71 C46 71 69 55 69 40 C69 27 59 17 46 17 Z"
      fill="#5bc4e8" opacity=".18"
    />
    <rect x="36" y="32" width="20" height="16" rx="3" fill="white" opacity=".92" />
    <path d="M40 32 C40 29 52 29 52 32" stroke="white" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    <rect x="42" y="36" width="8" height="5" rx="1.5" fill="#f5a623" opacity=".85" />
  </svg>
);

export default FinditLogo;
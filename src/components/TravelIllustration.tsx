export function TravelIllustration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 520 340" className={className} aria-hidden="true">
      {/* folded map */}
      <g transform="translate(250 18) rotate(-4)">
        <path d="M0 40 L90 10 L180 40 L270 10 L270 190 L180 220 L90 190 L0 220 Z" fill="#dfeadb" stroke="#9fb59a" strokeWidth="3" strokeLinejoin="round" />
        <path d="M0 40 L90 10 L90 190 L0 220 Z" fill="#cfe3f1" />
        <path d="M90 10 L180 40 L180 220 L90 190 Z" fill="#e6efd9" />
        <path d="M180 40 L270 10 L270 190 L180 220 Z" fill="#cfe3f1" />
        <ellipse cx="135" cy="120" rx="30" ry="22" fill="#b7d39a" />
        <ellipse cx="222" cy="150" rx="24" ry="16" fill="#b7d39a" />
        <ellipse cx="40" cy="100" rx="18" ry="12" fill="#b7d39a" />
        <path d="M20 180 C 70 120, 120 170, 170 100 S 250 60, 262 50" stroke="#1f8a8a" strokeWidth="3" strokeDasharray="6 6" fill="none" />
        <g transform="translate(170 60)">
          <path d="M0 -30 a20 20 0 0 1 20 20 c0 14 -20 34 -20 34 s-20 -20 -20 -34 a20 20 0 0 1 20 -20z" fill="#e0483d" stroke="#b8322a" strokeWidth="3" />
          <circle cx="0" cy="-10" r="7" fill="#fff" />
        </g>
      </g>
      {/* suitcase */}
      <g transform="translate(36 112)">
        <rect x="50" y="-24" width="70" height="30" rx="8" fill="none" stroke="#8b5e3c" strokeWidth="8" />
        <rect x="0" y="0" width="170" height="200" rx="16" fill="#f26b1d" stroke="#c9541a" strokeWidth="4" />
        <rect x="40" y="0" width="16" height="200" fill="#d4570e" />
        <rect x="114" y="0" width="16" height="200" fill="#d4570e" />
        <rect x="8" y="8" width="154" height="10" rx="4" fill="#fff" opacity="0.25" />
        <circle cx="82" cy="80" r="20" fill="#fff" stroke="#1f8a8a" strokeWidth="3" />
        <text x="82" y="85" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1f8a8a" fontFamily="inherit">
          ROM
        </text>
        <rect x="20" y="140" width="30" height="30" rx="4" fill="#f6c445" transform="rotate(-8 35 155)" />
        <rect x="125" y="150" width="30" height="20" rx="3" fill="#1f8a8a" transform="rotate(6 140 160)" />
      </g>
      {/* compass */}
      <g transform="translate(410 250)">
        <circle r="62" fill="#fff8ea" stroke="#8b5e3c" strokeWidth="9" />
        <circle r="48" fill="none" stroke="#e7d7bf" strokeWidth="2" />
        <path d="M0 -42 L11 0 L-11 0 Z" fill="#e0483d" />
        <path d="M0 42 L11 0 L-11 0 Z" fill="#fff" stroke="#d8cbb5" strokeWidth="2" />
        <circle r="5" fill="#1b1b1b" />
        <text x="0" y="-70" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1b1b1b">
          N
        </text>
        <text x="0" y="78" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1b1b1b">
          S
        </text>
        <text x="74" y="5" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1b1b1b">
          E
        </text>
        <text x="-74" y="5" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1b1b1b">
          W
        </text>
        <rect x="-8" y="-82" width="16" height="12" rx="3" fill="#8b5e3c" />
      </g>
    </svg>
  );
}

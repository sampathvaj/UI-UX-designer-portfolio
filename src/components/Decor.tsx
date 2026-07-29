type Shape = 'ring' | 'square' | 'donut' | 'dots';

const GRAD_A = '#646973';
const GRAD_B = '#BBCCD7';

export default function Decor({ shape }: { shape: Shape }) {
  const common = { xmlns: 'http://www.w3.org/2000/svg', viewBox: '0 0 120 120' };

  if (shape === 'ring') {
    return (
      <svg {...common} className="h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="d-ring" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={GRAD_A} />
            <stop offset="100%" stopColor={GRAD_B} />
          </linearGradient>
        </defs>
        <circle cx="60" cy="60" r="44" fill="none" stroke="url(#d-ring)" strokeWidth="10" opacity="0.5" />
        <circle cx="60" cy="60" r="22" fill="none" stroke="url(#d-ring)" strokeWidth="3" opacity="0.35" />
      </svg>
    );
  }

  if (shape === 'square') {
    return (
      <svg {...common} className="h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="d-sq" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#B600A8" />
            <stop offset="100%" stopColor="#7621B0" />
          </linearGradient>
        </defs>
        <rect x="22" y="22" width="76" height="76" rx="24" fill="none" stroke="url(#d-sq)" strokeWidth="8" opacity="0.55" />
        <rect x="46" y="46" width="28" height="28" rx="10" fill="url(#d-sq)" opacity="0.35" />
      </svg>
    );
  }

  if (shape === 'donut') {
    return (
      <svg {...common} className="h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="d-do" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#BE4C00" />
            <stop offset="100%" stopColor="#B600A8" />
          </linearGradient>
        </defs>
        <path
          d="M60 14a46 46 0 1 1-32.5 78.5"
          fill="none"
          stroke="url(#d-do)"
          strokeWidth="11"
          strokeLinecap="round"
          opacity="0.5"
        />
        <circle cx="60" cy="60" r="12" fill="url(#d-do)" opacity="0.4" />
      </svg>
    );
  }

  return (
    <svg {...common} className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="d-dt" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={GRAD_B} />
          <stop offset="100%" stopColor={GRAD_A} />
        </linearGradient>
      </defs>
      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2, 3].map((c) => (
          <circle
            key={`${r}-${c}`}
            cx={24 + c * 24}
            cy={24 + r * 24}
            r={5 - Math.abs(r - c) * 0.7}
            fill="url(#d-dt)"
            opacity={0.5 - Math.abs(r - c) * 0.08}
          />
        ))
      )}
    </svg>
  );
}

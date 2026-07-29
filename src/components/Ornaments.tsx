import type { ReactNode } from 'react';

export function OrbitBadge({ className = '' }: { className?: string }) {
  return (
    <div className={`pointer-events-none ${className}`} aria-hidden="true">
      <svg viewBox="0 0 120 120" className="h-full w-full">
        <circle cx="60" cy="60" r="52" fill="none" stroke="#D7E2EA" strokeOpacity="0.16" strokeWidth="1.5" />
        <circle cx="60" cy="60" r="38" fill="none" stroke="#D7E2EA" strokeOpacity="0.28" strokeWidth="1.5" />
        <circle cx="60" cy="60" r="17" fill="#D7E2EA" fillOpacity="0.85" />
        <circle cx="98" cy="88" r="5" fill="#D7E2EA" fillOpacity="0.9" />
      </svg>
    </div>
  );
}

export function DotGrid({
  cols = 6,
  rows = 6,
  className = '',
}: {
  cols?: number;
  rows?: number;
  className?: string;
}) {
  const w = cols * 16;
  const h = rows * 16;
  return (
    <div className={`pointer-events-none ${className}`} aria-hidden="true">
      <svg viewBox={`0 0 ${w} ${h}`} className="h-full w-full">
        {Array.from({ length: rows }).map((_, r) =>
          Array.from({ length: cols }).map((_, c) => (
            <circle
              key={`${r}-${c}`}
              cx={8 + c * 16}
              cy={8 + r * 16}
              r="1.8"
              fill="#D7E2EA"
              fillOpacity={0.3 - Math.min(r, c) * 0.03}
            />
          ))
        )}
      </svg>
    </div>
  );
}

export function IconChip({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none flex items-center justify-center rounded-2xl border border-[#D7E2EA]/18 bg-[#141414] text-[#D7E2EA]/80 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.9)] ${className}`}
    >
      {children}
    </div>
  );
}

export function EllipseOrbit({ className = '' }: { className?: string }) {
  return (
    <div className={`pointer-events-none ${className}`} aria-hidden="true">
      <svg viewBox="0 0 620 260" className="h-full w-full">
        <ellipse
          cx="310"
          cy="130"
          rx="300"
          ry="112"
          fill="none"
          stroke="#D7E2EA"
          strokeOpacity="0.22"
          strokeWidth="1.2"
          transform="rotate(-9 310 130)"
        />
        <circle cx="592" cy="158" r="6" fill="#D7E2EA" fillOpacity="0.9" />
      </svg>
    </div>
  );
}

export function ScrollCue({ className = '' }: { className?: string }) {
  return (
    <div className={`flex flex-col items-center gap-2 ${className}`} aria-hidden="true">
      <span className="flex h-9 w-6 items-start justify-center rounded-full border border-[#D7E2EA]/25 pt-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-[#D7E2EA]/70" />
      </span>
      <svg viewBox="0 0 24 14" className="h-3 w-5">
        <path d="M3 3l9 8 9-8" fill="none" stroke="#D7E2EA" strokeOpacity="0.5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

export function DashedArc({ className = '' }: { className?: string }) {
  return (
    <div className={`pointer-events-none ${className}`} aria-hidden="true">
      <svg viewBox="0 0 420 300" className="h-full w-full">
        <path
          d="M14 268C14 122 118 20 250 20c86 0 156 52 156 122"
          fill="none"
          stroke="#D7E2EA"
          strokeOpacity="0.28"
          strokeWidth="1.2"
          strokeDasharray="3 9"
          strokeLinecap="round"
        />
        <circle cx="128" cy="66" r="4" fill="#D7E2EA" fillOpacity="0.8" />
        <circle cx="330" cy="60" r="3" fill="#D7E2EA" fillOpacity="0.6" />
        <circle cx="404" cy="150" r="4" fill="#D7E2EA" fillOpacity="0.75" />
      </svg>
    </div>
  );
}

function GlassCard({ className = '', children }: { className?: string; children: ReactNode }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none rounded-xl border border-[#D7E2EA]/14 bg-[#D7E2EA]/[0.05] p-2.5 backdrop-blur-sm ${className}`}
    >
      {children}
    </div>
  );
}

export function MockBrowser({ className = '' }: { className?: string }) {
  return (
    <GlassCard className={className}>
      <div className="mb-2 flex items-center gap-1">
        <span className="h-1.5 w-1.5 rounded-full bg-[#D7E2EA]/45" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#D7E2EA]/30" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#D7E2EA]/20" />
      </div>
      <div className="flex gap-2">
        <div className="flex h-10 w-12 items-center justify-center rounded-md bg-[#D7E2EA]/12">
          <svg viewBox="0 0 24 24" className="h-4 w-4">
            <path d="M3 17l5-6 4 4 3-3 6 5" fill="none" stroke="#D7E2EA" strokeOpacity="0.5" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="8.5" cy="7.5" r="1.6" fill="#D7E2EA" fillOpacity="0.5" />
          </svg>
        </div>
        <div className="flex flex-1 flex-col justify-center gap-1.5">
          <span className="block h-1.5 w-full rounded-full bg-[#D7E2EA]/22" />
          <span className="block h-1.5 w-3/4 rounded-full bg-[#D7E2EA]/16" />
          <span className="block h-1.5 w-1/2 rounded-full bg-[#D7E2EA]/12" />
        </div>
      </div>
    </GlassCard>
  );
}

export function MockList({ className = '' }: { className?: string }) {
  return (
    <GlassCard className={className}>
      <div className="flex flex-col gap-2">
        {[1, 0.75, 0.5].map((wRatio, i) => (
          <span key={i} className="flex items-center gap-2">
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#D7E2EA]/40" />
            <span
              className="block h-1.5 rounded-full bg-[#D7E2EA]/20"
              style={{ width: `${wRatio * 100}%` }}
            />
          </span>
        ))}
      </div>
    </GlassCard>
  );
}

export function MockPhone({ className = '' }: { className?: string }) {
  return (
    <GlassCard className={className}>
      <div className="flex h-full flex-col items-center justify-center gap-2 px-2 py-1">
        <svg viewBox="0 0 24 24" className="h-5 w-5">
          <path d="M6 8h12l-1 12H7L6 8z" fill="none" stroke="#D7E2EA" strokeOpacity="0.55" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M9 8V6a3 3 0 016 0v2" fill="none" stroke="#D7E2EA" strokeOpacity="0.55" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <span className="block h-1.5 w-8 rounded-full bg-[#D7E2EA]/20" />
      </div>
    </GlassCard>
  );
}

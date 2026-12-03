import type { CSSProperties, ReactNode } from "react";

/* Decoración navideña: luces animadas, moño y gorro. Todo en SVG/CSS propio. */

const BULB_COLORS = ["#ff3b3b", "#ffd24a", "#3ddc6b", "#3fb6ff", "#ff8a1f"];

/**
 * Envuelve una línea de texto y le cuelga una tira de luces encendidas encima.
 * Los tamaños van en `em`, así que escala con el tamaño de la letra.
 */
export function LightString({ children, bulbs = 10 }: { children: ReactNode; bulbs?: number }) {
  const items = Array.from({ length: bulbs }, (_, i) => i);
  // Puntos donde cuelga el cable entre foco y foco (forma de guirnalda).
  const step = 100 / bulbs;
  let wire = "M0,1";
  for (let i = 0; i < bulbs; i++) {
    const x0 = i * step;
    const x1 = x0 + step;
    wire += ` Q${x0 + step / 2},9 ${x1},1`;
  }

  return (
    <span className="relative inline-block">
      <span aria-hidden="true" className="pointer-events-none absolute inset-x-[-.04em] top-[-.13em] h-[.16em]">
        <svg viewBox="0 0 100 10" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
          <path d={wire} fill="none" stroke="#1d2a17" strokeWidth="2.2" vectorEffect="non-scaling-stroke" />
        </svg>
        {items.map((i) => {
          const color = BULB_COLORS[i % BULB_COLORS.length];
          return (
            <span
              key={i}
              className="xmas-bulb absolute top-[.07em] block h-[.15em] w-[.085em] -translate-x-1/2 rounded-[45%_45%_50%_50%/35%_35%_65%_65%]"
              style={
                {
                  left: `${(i + 0.5) * step}%`,
                  "--bulb": color,
                  animationDelay: `${(i * 0.37) % 1.8}s`,
                  animationDuration: `${1.4 + ((i * 7) % 5) * 0.18}s`,
                } as CSSProperties
              }
            >
              <span className="absolute -top-[.03em] left-1/2 block h-[.04em] w-[.055em] -translate-x-1/2 rounded-[1px] bg-[#2b3524]" />
            </span>
          );
        })}
      </span>
      {children}
    </span>
  );
}

/** Moño navideño rojo con borde dorado. */
export function ChristmasBow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 190" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="bow-red" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff4b3e" />
          <stop offset=".55" stopColor="#d9141f" />
          <stop offset="1" stopColor="#9c0b14" />
        </linearGradient>
        <linearGradient id="bow-inner" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a50d17" />
          <stop offset="1" stopColor="#6e0710" />
        </linearGradient>
        <linearGradient id="bow-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffe7a3" />
          <stop offset=".5" stopColor="#d1af71" />
          <stop offset="1" stopColor="#a07a32" />
        </linearGradient>
      </defs>

      {/* Colas */}
      <path d="M100 96 L62 176 L80 166 L90 186 L120 104 Z" fill="url(#bow-red)" stroke="url(#bow-gold)" strokeWidth="3" strokeLinejoin="round" />
      <path d="M120 96 L158 176 L140 166 L130 186 L100 104 Z" fill="url(#bow-red)" stroke="url(#bow-gold)" strokeWidth="3" strokeLinejoin="round" />

      {/* Lazos */}
      <path d="M108 84 C80 30 22 14 14 52 C8 84 46 104 108 92 Z" fill="url(#bow-red)" stroke="url(#bow-gold)" strokeWidth="3.5" />
      <path d="M112 84 C140 30 198 14 206 52 C212 84 174 104 112 92 Z" fill="url(#bow-red)" stroke="url(#bow-gold)" strokeWidth="3.5" />
      <path d="M104 86 C84 58 50 46 40 60 C34 72 58 86 104 89 Z" fill="url(#bow-inner)" opacity=".85" />
      <path d="M116 86 C136 58 170 46 180 60 C186 72 162 86 116 89 Z" fill="url(#bow-inner)" opacity=".85" />

      {/* Nudo */}
      <rect x="94" y="70" width="32" height="36" rx="11" fill="url(#bow-red)" stroke="url(#bow-gold)" strokeWidth="3.5" />
      <rect x="100" y="75" width="10" height="20" rx="5" fill="#fff" opacity=".28" />
    </svg>
  );
}

/** Gorro navideño pequeño. */
export function SantaHat({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 40" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="hat-red" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff4a3d" />
          <stop offset="1" stopColor="#b80f1a" />
        </linearGradient>
      </defs>
      <path d="M6 31 C8 16 18 4 31 5 C38 6 42 12 43 20 C39 15 34 13 30 14 C34 19 37 25 38 31 Z" fill="url(#hat-red)" />
      <circle cx="42.5" cy="22" r="4.6" fill="#fff8ec" />
      <rect x="2" y="28" width="40" height="10" rx="5" fill="#fff8ec" />
      <rect x="2" y="33" width="40" height="5" rx="2.5" fill="#e8dcc4" opacity=".6" />
    </svg>
  );
}

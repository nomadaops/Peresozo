import type { CSSProperties, ReactNode } from "react";

/* Decoración navideña: lucecitas animadas, moño y gorro. Todo en SVG/CSS propio. */

// Colores navideños: rojo, verde, dorado y blanco cálido.
const FAIRY_COLORS = ["#ff4a4a", "#46e07a", "#ffcf5a", "#fff3d6", "#ff7a7a", "#ffe08a"];

// Generador pseudoaleatorio con semilla: mismas posiciones en servidor y navegador.
function seeded(seed: number) {
  let t = seed;
  return () => {
    t = (t + 0x6d2b79f5) | 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Envuelve una línea de texto y le pone lucecitas sueltas (fairy lights)
 * que se encienden y apagan lento, cada una a su propio ritmo.
 * Los tamaños van en `em`, así que escalan con la letra.
 */
export function FairyLights({ children, count = 14, seed = 1 }: { children: ReactNode; count?: number; seed?: number }) {
  const rand = seeded(seed);
  const lights = Array.from({ length: count }, (_, i) => {
    const r = rand;
    return {
      // Repartidas a lo ancho (una por franja, con variación) y a distintas alturas.
      left: ((i + 0.15 + r() * 0.7) / count) * 100,
      top: 6 + r() * 78,
      size: 0.04 + r() * 0.035,
      color: FAIRY_COLORS[Math.floor(r() * FAIRY_COLORS.length)],
      duration: 3.2 + r() * 3.6,
      delay: -r() * 7,
    };
  });

  return (
    <span className="relative inline-block">
      {children}
      <span aria-hidden="true" className="pointer-events-none absolute inset-0">
        {lights.map((l, i) => (
          <span
            key={i}
            className="xmas-fairy absolute block -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={
              {
                left: `${l.left.toFixed(2)}%`,
                top: `${l.top.toFixed(2)}%`,
                width: `${l.size.toFixed(3)}em`,
                height: `${l.size.toFixed(3)}em`,
                "--light": l.color,
                animationDuration: `${l.duration.toFixed(2)}s`,
                animationDelay: `${l.delay.toFixed(2)}s`,
              } as CSSProperties
            }
          />
        ))}
      </span>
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

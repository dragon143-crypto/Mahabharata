import { useMemo } from "react";

type Props = {
  count?: number;
  className?: string;
};

/**
 * Drifting ember/dust particles — pure CSS, no JS animation loop.
 * Used as the cinematic atmospheric layer behind heroes & dark sections.
 */
export function ParticleField({ count = 36, className = "" }: Props) {
  const particles = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        left: Math.random() * 100,
        size: 1 + Math.random() * 3,
        delay: -Math.random() * 8,
        duration: 8 + Math.random() * 12,
        opacity: 0.3 + Math.random() * 0.6,
        hue: Math.random() > 0.5 ? "var(--gold)" : "var(--ember)",
      })),
    [count],
  );

  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {particles.map((p, i) => (
        <span
          key={i}
          className="absolute bottom-0 block rounded-full blur-[0.5px]"
          style={{
            left: `${p.left}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            background: p.hue,
            opacity: p.opacity,
            boxShadow: `0 0 ${p.size * 4}px ${p.hue}`,
            animation: `ember ${p.duration}s linear ${p.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

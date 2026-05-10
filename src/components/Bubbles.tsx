import { useMemo } from "react";

export function Bubbles({ count = 18, className = "" }: { count?: number; className?: string }) {
  const bubbles = useMemo(
    () =>
      Array.from({ length: count }).map(() => ({
        size: 20 + Math.random() * 80,
        left: Math.random() * 100,
        duration: 12 + Math.random() * 18,
        delay: -Math.random() * 20,
        drift: (Math.random() - 0.5) * 120,
      })),
    [count]
  );
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {bubbles.map((b, i) => (
        <span
          key={i}
          className="bubble"
          style={{
            width: b.size,
            height: b.size,
            left: `${b.left}%`,
            animationDuration: `${b.duration}s`,
            animationDelay: `${b.delay}s`,
            ["--drift" as string]: `${b.drift}px`,
          }}
        />
      ))}
    </div>
  );
}

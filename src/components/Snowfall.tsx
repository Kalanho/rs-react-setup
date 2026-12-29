import './Snowfall.css';

interface Flake {
  id: number;
  left: number;
  duration: number;
  delay: number;
  size: number;
  opacity: number;
}

const FLAKES: Flake[] = Array.from({ length: 40 }, (_, i) => ({
  id: i,
  left: Math.random() * 100,
  duration: 6 + Math.random() * 8,
  delay: Math.random() * 6,
  size: 8 + Math.random() * 14,
  opacity: 0.4 + Math.random() * 0.6,
}));

export function Snowfall() {
  return (
    <div className="snowfall" aria-hidden="true">
      {FLAKES.map((f) => (
        <span
          key={f.id}
          className="snowflake"
          style={{
            left: `${f.left}%`,
            fontSize: `${f.size}px`,
            opacity: f.opacity,
            animationDuration: `${f.duration}s`,
            animationDelay: `${f.delay}s`,
          }}
        >
          ❄
        </span>
      ))}
    </div>
  );
}

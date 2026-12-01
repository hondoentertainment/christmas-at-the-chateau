const flakes = [
  { left: "6%", delay: "0s", duration: "18s", size: 3, opacity: 0.4 },
  { left: "14%", delay: "3s", duration: "22s", size: 2, opacity: 0.28 },
  { left: "22%", delay: "7s", duration: "16s", size: 4, opacity: 0.35 },
  { left: "31%", delay: "1.5s", duration: "24s", size: 2, opacity: 0.25 },
  { left: "39%", delay: "5s", duration: "19s", size: 3, opacity: 0.32 },
  { left: "48%", delay: "9s", duration: "21s", size: 2, opacity: 0.22 },
  { left: "56%", delay: "2s", duration: "17s", size: 4, opacity: 0.3 },
  { left: "64%", delay: "6s", duration: "23s", size: 2, opacity: 0.26 },
  { left: "73%", delay: "4s", duration: "18s", size: 3, opacity: 0.38 },
  { left: "81%", delay: "8s", duration: "20s", size: 2, opacity: 0.24 },
  { left: "89%", delay: "1s", duration: "15s", size: 3, opacity: 0.33 },
  { left: "95%", delay: "10s", duration: "25s", size: 2, opacity: 0.2 },
];

const lights = [
  { top: "12%", left: "8%", delay: "0s" },
  { top: "22%", left: "92%", delay: "1.2s" },
  { top: "48%", left: "4%", delay: "0.6s" },
  { top: "70%", left: "96%", delay: "1.8s" },
  { top: "86%", left: "18%", delay: "0.4s" },
  { top: "90%", left: "78%", delay: "1.4s" },
];

export function CrestSnow() {
  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-0 h-28 overflow-hidden"
      aria-hidden="true"
    >
      {flakes.slice(0, 8).map((flake) => (
        <span
          key={`crest-${flake.left}`}
          className="crest-flake"
          style={{
            left: flake.left,
            width: flake.size,
            height: flake.size,
            animationDelay: flake.delay,
            animationDuration: flake.duration,
          }}
        />
      ))}
    </div>
  );
}

export function Snow() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden print:hidden" aria-hidden="true">
      {flakes.map((flake) => (
        <span
          key={`${flake.left}-${flake.delay}`}
          className="snowflake"
          style={{
            left: flake.left,
            width: flake.size,
            height: flake.size,
            opacity: flake.opacity,
            animationDelay: flake.delay,
            animationDuration: flake.duration,
          }}
        />
      ))}
      {lights.map((light) => (
        <span
          key={`${light.top}-${light.left}`}
          className="twinkle absolute size-1 rotate-45 bg-gold"
          style={{ top: light.top, left: light.left, animationDelay: light.delay }}
        />
      ))}
    </div>
  );
}

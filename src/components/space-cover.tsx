/**
 * Deterministic "space" cover for a post: night sky, stars and one planet,
 * so every card matches the hero. Same slug -> same picture in every language.
 */

const planets = [
  { a: "#6d8cff", b: "#1b2a8f", ring: true },
  { a: "#ffb56b", b: "#a33b1d", ring: false },
  { a: "#7ef0d0", b: "#0f6b6b", ring: true },
  { a: "#c39bff", b: "#4a1f8f", ring: false },
  { a: "#ff8fa3", b: "#7a1f4f", ring: true },
];

function rng(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
}

function hash(str: string) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619);
  return h >>> 0;
}

export function SpaceCover({ seed, className }: { seed: string; className?: string }) {
  const key = seed.replace(/^[a-z-]+\//, ""); // drop locale prefix
  const h = hash(key);
  const r = rng(h);
  const p = planets[(h >>> 16) % planets.length];
  const id = `c${h.toString(36)}`;

  const stars = Array.from({ length: 70 }, () => ({
    x: r() * 400,
    y: r() * 250,
    s: r() < 0.9 ? 0.6 + r() * 0.6 : 1.4 + r() * 0.6,
    o: 0.35 + r() * 0.65,
  }));
  const px = 120 + r() * 160;
  const py = 90 + r() * 70;
  const pr = 46 + r() * 26;
  const tilt = -25 + r() * 50;

  return (
    <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden>
      <defs>
        <radialGradient id={`${id}-sky`} cx="50%" cy="110%" r="90%">
          <stop offset="0%" stopColor="#1a2350" />
          <stop offset="60%" stopColor="#090b16" />
          <stop offset="100%" stopColor="#05060a" />
        </radialGradient>
        <radialGradient id={`${id}-planet`} cx="35%" cy="30%" r="80%">
          <stop offset="0%" stopColor={p.a} />
          <stop offset="100%" stopColor={p.b} />
        </radialGradient>
        <radialGradient id={`${id}-shade`} cx="80%" cy="85%" r="75%">
          <stop offset="0%" stopColor="#000" stopOpacity="0.65" />
          <stop offset="70%" stopColor="#000" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="250" fill={`url(#${id}-sky)`} />
      {stars.map((s, i) => (
        <circle key={i} cx={s.x} cy={s.y} r={s.s} fill="#fff" opacity={s.o} />
      ))}
      <g transform={`rotate(${tilt} ${px} ${py})`}>
        {p.ring && (
          <ellipse cx={px} cy={py} rx={pr * 1.75} ry={pr * 0.42} fill="none" stroke={p.a} strokeOpacity="0.55" strokeWidth="3" />
        )}
        <circle cx={px} cy={py} r={pr} fill={`url(#${id}-planet)`} />
        <circle cx={px} cy={py} r={pr} fill={`url(#${id}-shade)`} />
        {p.ring && (
          // front half of the ring, drawn over the planet
          <path
            d={`M ${px - pr * 1.75} ${py} A ${pr * 1.75} ${pr * 0.42} 0 0 0 ${px + pr * 1.75} ${py}`}
            fill="none"
            stroke={p.a}
            strokeOpacity="0.8"
            strokeWidth="3"
          />
        )}
      </g>
      {/* tiny accent moon */}
      <circle cx={px + pr * 1.9} cy={py - pr * 0.9} r={4} fill="#3d6bff" />
    </svg>
  );
}

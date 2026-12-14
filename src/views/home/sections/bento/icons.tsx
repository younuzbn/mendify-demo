/** Line icons from the proof-grid source: a clock, and three people. */

const sparkle = (x: number, y: number, k: number) => (
  <path
    transform={`translate(${x} ${y}) scale(${k})`}
    d="M0 -9 C1.2 -3.4 3.4 -1.2 9 0 C3.4 1.2 1.2 3.4 0 9 C-1.2 3.4 -3.4 1.2 -9 0 C-3.4 -1.2 -1.2 -3.4 0 -9 Z"
    fill="currentColor"
  />
);

const ticks = Array.from({ length: 12 }, (_, i) => {
  const a = (i * Math.PI) / 6;
  const s = Math.sin(a);
  const c = Math.cos(a);
  return (
    <line
      key={i}
      x1={(60 + s * 25.5).toFixed(2)}
      y1={(56 - c * 25.5).toFixed(2)}
      x2={(60 + s * 28.5).toFixed(2)}
      y2={(56 - c * 28.5).toFixed(2)}
    />
  );
});

export const ClockIcon = () => (
  <svg viewBox="0 0 120 112" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="h-auto w-[min(9.25rem,64%)]" aria-hidden>
    <circle cx="60" cy="56" r="32" />
    {ticks}
    <path d="M60 56 L60 34" strokeWidth="1.8" />
    <path d="M60 56 L75 46" strokeWidth="1.8" />
    <circle cx="60" cy="56" r="1.6" fill="currentColor" stroke="none" />
    <g stroke="none">
      {sparkle(22, 20, 0.95)}
      {sparkle(101, 26, 0.72)}
      {sparkle(19, 88, 1.05)}
      {sparkle(104, 84, 0.62)}
    </g>
  </svg>
);

export const PeopleIcon = () => (
  <svg viewBox="0 0 140 112" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="h-auto w-[min(9.25rem,64%)]" aria-hidden>
    <g stroke="none">
      {sparkle(47, 26, 0.85)}
      {sparkle(70, 15, 1.25)}
      {sparkle(95, 27, 0.95)}
    </g>
    <circle cx="44" cy="63" r="9" />
    <path d="M28 96 C28 82 34 76 44 76 C48.5 76 52 77.2 54.6 79.4" />
    <circle cx="96" cy="63" r="9" />
    <path d="M112 96 C112 82 106 76 96 76 C91.5 76 88 77.2 85.4 79.4" />
    <circle cx="70" cy="57" r="11.5" />
    <path d="M51 96 C51 80.5 58.5 73.5 70 73.5 C81.5 73.5 89 80.5 89 96" />
  </svg>
);

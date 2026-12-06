import React from 'react';

// Vector redraw of the West Bricklaying Waikato logo (original only exists as a
// cropped low-res image). Arched slab lettering, brick wall, crossed trowels,
// EST./2015 band, WAIKATO base. Uses the "Graduate" Google font (loaded in index.html).
// fg = ink colour, bg = colour behind the logo (fills bricks + knocks out lines).

const BRICK_H = 44;
const BRICK_W = 110;
const GAP = 12;

interface Row { y: number; xa: number; xb: number; off: number }
const ROWS: Row[] = [
  // off 87 centres a brick on x=300; off 26 centres a joint on x=300 (symmetric bond)
  { y: 150, xa: 178, xb: 422, off: 87 },
  { y: 206, xa: 100, xb: 500, off: 26 },
  { y: 262, xa: 40, xb: 560, off: 87 },
  { y: 318, xa: 100, xb: 500, off: 26 },
  { y: 374, xa: 178, xb: 422, off: 87 },
];

function bricks(r: Row) {
  const out: { x: number; w: number }[] = [];
  // tile from far left so every row shares the same bond, then trim to [xa, xb]
  for (let x = -BRICK_W * 3 + r.off; x < 700; x += BRICK_W + GAP) {
    const a = Math.max(x, r.xa);
    const b = Math.min(x + BRICK_W, r.xb);
    if (b - a > 18) out.push({ x: a, w: b - a });
  }
  return out;
}

// One trowel drawn pointing down (handle up), pivoting where the two shanks cross.
const BLADE = 'M-44 44 C-28 31 28 31 44 44 C38 90 20 128 5 164 Q0 170 -5 164 C-20 128 -38 90 -44 44 Z';
const Trowel: React.FC<{ angle: number; fg: string; bg: string }> = ({ angle, fg, bg }) => (
  <g transform={`translate(300 205) rotate(${angle}) translate(0 40)`}>
    <g stroke={bg} strokeWidth={14} strokeLinejoin="round" fill={bg}>
      <rect x={-12} y={-140} width={24} height={84} rx={10} />
      <path d="M0 -56 L0 40" />
      <path d={BLADE} />
    </g>
    <rect x={-12} y={-140} width={24} height={84} rx={10} fill={fg} />
    <rect x={-14} y={-60} width={28} height={12} rx={2} fill={fg} />
    <path d="M0 -50 L0 40" stroke={fg} strokeWidth={8} strokeLinecap="round" />
    <path d={BLADE} fill={fg} />
  </g>
);

const WestLogo: React.FC<{ fg?: string; bg?: string; className?: string; title?: string }> = ({
  fg = '#111111',
  bg = '#ffffff',
  className,
  title = 'West Bricklaying Waikato Ltd',
}) => (
  <svg viewBox="0 0 600 520" className={className} role="img" aria-label={title} xmlns="http://www.w3.org/2000/svg">
    <title>{title}</title>
    <defs>
      <path id="west-arc" d="M58 300 A 245 245 0 0 1 542 300" />
    </defs>

    {/* brick wall */}
    <g stroke={fg} strokeWidth={7} fill={bg}>
      {ROWS.map((r) => bricks(r).map((b) => <rect key={`${r.y}-${b.x}`} x={b.x} y={r.y} width={b.w} height={BRICK_H} />))}
    </g>

    {/* EST. / 2015 band rails running past the wall */}
    <g stroke={fg} strokeWidth={9} strokeLinecap="square">
      <line x1={6} y1={262} x2={40} y2={262} />
      <line x1={6} y1={306} x2={40} y2={306} />
      <line x1={560} y1={262} x2={594} y2={262} />
      <line x1={560} y1={306} x2={594} y2={306} />
    </g>
    <g fill={fg} stroke={fg} strokeWidth={1} fontFamily="'Graduate', 'Rockwell', serif" fontSize={24} textAnchor="middle">
      <text x={76} y={294}>EST.</text>
      <text x={524} y={294}>2015</text>
    </g>

    <Trowel angle={-48} fg={fg} bg={bg} />
    <Trowel angle={48} fg={fg} bg={bg} />

    {/* lettering */}
    <text fill={fg} stroke={fg} strokeWidth={2.4} fontFamily="'Graduate', 'Rockwell', serif" fontSize={58} textAnchor="middle" textLength={590} lengthAdjust="spacing">
      <textPath href="#west-arc" startOffset="50%">WEST BRICKLAYING</textPath>
    </text>
    <text x={300} y={496} fill={fg} stroke={fg} strokeWidth={3} fontFamily="'Graduate', 'Rockwell', serif" fontSize={76} textAnchor="middle" letterSpacing={8}>
      WAIKATO
    </text>
  </svg>
);

export default WestLogo;

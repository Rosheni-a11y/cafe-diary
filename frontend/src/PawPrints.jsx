// Cafes where cats walk around.
const CAT_CAFES = ["neko-and-kopi"];

const STEPS = [
  [14, 74],
  [40, 48],
  [72, 66],
  [100, 36],
  [132, 52],
  [160, 22],
];

/** A cat walked over the page. Only decoration, and only at cat cafes. */
export default function PawPrints({ slug }) {
  if (!CAT_CAFES.includes(slug)) return null;
  return (
    <svg className="paw-prints" viewBox="0 0 180 95" aria-hidden="true">
      {STEPS.map(([x, y]) => (
        <g key={x} transform={`translate(${x} ${y}) rotate(62)`}>
          <path d="M0-2c5 0 9 5 9 9 0 5-5 4-9 4s-9 1-9-4c0-4 4-9 9-9Z" />
          <ellipse cx="-9" cy="-4" rx="2.8" ry="4" />
          <ellipse cx="-3.5" cy="-9" rx="2.8" ry="4.2" />
          <ellipse cx="3.5" cy="-9" rx="2.8" ry="4.2" />
          <ellipse cx="9" cy="-4" rx="2.8" ry="4" />
        </g>
      ))}
    </svg>
  );
}

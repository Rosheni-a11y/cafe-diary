/** A red map pin. Decoration only, so screen readers skip it. */
export default function Pin({ width = 16 }) {
  return (
    <svg
      className="pin"
      viewBox="0 0 16 20"
      width={width}
      height={width * 1.25}
      aria-hidden="true"
    >
      <path d="M8 0a8 8 0 0 0-8 8c0 5 8 12 8 12s8-7 8-12a8 8 0 0 0-8-8Zm0 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z" />
    </svg>
  );
}

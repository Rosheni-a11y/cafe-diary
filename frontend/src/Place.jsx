/** The area of a cafe, with a red map pin. */
export default function Place({ area }) {
  if (!area) return null;
  return (
    <p className="place">
      <svg viewBox="0 0 16 20" width="16" height="20" aria-hidden="true">
        <path d="M8 0a8 8 0 0 0-8 8c0 5 8 12 8 12s8-7 8-12a8 8 0 0 0-8-8Zm0 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z" />
      </svg>
      <span>{area}</span>
    </p>
  );
}

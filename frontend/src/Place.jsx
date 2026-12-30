import Pin from "./Pin.jsx";

/** The area of a cafe, with a red map pin. */
export default function Place({ area }) {
  if (!area) return null;
  return (
    <p className="place">
      <Pin />
      <span>{area}</span>
    </p>
  );
}

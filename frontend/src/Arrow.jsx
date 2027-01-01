/** A hand-drawn arrow. It points right; CSS turns it around where needed. */
export default function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 44 24" aria-hidden="true">
      <path d="M3 14C14 9 27 9 40 12M30 4c3 4 6 6 10 8-5 2-8 5-10 9" />
    </svg>
  );
}

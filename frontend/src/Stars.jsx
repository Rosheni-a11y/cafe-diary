/** One star. CSS decides if it is full or empty. */
export function Star() {
  return (
    <svg className="star" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2.5 14.9 8.7 21.7 9.6 16.7 14.3 18 21 12 17.7 6 21 7.3 14.3 2.3 9.6 9.1 8.7Z" />
    </svg>
  );
}

const NUMBERS = [1, 2, 3, 4, 5];

export function StarRating({ stars }) {
  return (
    <p
      className="star-rating"
      role="img"
      aria-label={`${stars} out of 5 stars`}
    >
      {NUMBERS.map((number) => (
        <span key={number} data-full={number <= stars}>
          <Star />
        </span>
      ))}
    </p>
  );
}

/** Radio buttons that look like stars, so the keyboard works by itself. */
export function StarInput() {
  return (
    <fieldset className="star-input">
      <legend>How many stars?</legend>
      {NUMBERS.map((number) => (
        <label key={number}>
          <input type="radio" name="stars" value={number} required />
          <span className="only-for-screen-readers">
            {number === 1 ? "1 star" : `${number} stars`}
          </span>
          <Star />
        </label>
      ))}
    </fieldset>
  );
}

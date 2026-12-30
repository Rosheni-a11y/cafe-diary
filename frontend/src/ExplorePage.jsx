import { useState } from "react";

import { findPhoto } from "./photos.js";
import Polaroid from "./Polaroid.jsx";
import { goTo, Link } from "./router.jsx";

/** A deck of polaroids. The address remembers which one is on top. */
export default function ExplorePage({ cafes, topSlug }) {
  const [lastMove, setLastMove] = useState(null);

  const total = cafes.length;
  // An unknown or missing cafe in the address starts at the first card.
  const top = Math.max(
    cafes.findIndex(({ slug }) => slug === topSlug),
    0,
  );

  function putOnTop(position) {
    const { slug } = cafes[position];
    goTo(`/explore?cafe=${slug}`, { replace: true });
  }

  function showNext() {
    setLastMove({ slug: cafes[top].slug, name: "to-back" });
    putOnTop((top + 1) % total);
  }

  function showPrevious() {
    const previous = (top - 1 + total) % total;
    setLastMove({ slug: cafes[previous].slug, name: "to-front" });
    putOnTop(previous);
  }

  return (
    <div className="explore">
      <h1>Explore</h1>
      <ul className="deck">
        {cafes.map((cafe, position) => {
          const depth = (position - top + total) % total;
          return (
            <li
              key={cafe.slug}
              className="deck-card"
              data-depth={Math.min(depth, 3)}
              data-move={lastMove?.slug === cafe.slug ? lastMove.name : null}
              // Cards below the top one can't be read, clicked or tabbed to.
              inert={depth > 0}
            >
              <Link to={`/cafes/${cafe.slug}`}>
                <Polaroid photo={findPhoto(cafe.slug)} caption={cafe.name}>
                  <span className="open-hint">Open this cafe</span>
                </Polaroid>
              </Link>
            </li>
          );
        })}
      </ul>
      <p className="counter" role="status">
        {top + 1} of {total}
        <span className="only-for-screen-readers">: {cafes[top].name}</span>
      </p>
      {total > 1 && (
        <div className="deck-buttons">
          <button type="button" className="quiet-button" onClick={showPrevious}>
            Previous
          </button>
          <button type="button" onClick={showNext}>
            Next cafe
          </button>
        </div>
      )}
    </div>
  );
}

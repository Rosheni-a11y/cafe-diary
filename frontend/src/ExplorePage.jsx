import { useState } from "react";

import CafePhoto from "./CafePhoto.jsx";
import cupSeat from "./drawings/cup-seat.svg";
import { findPhoto } from "./photos.js";
import Place from "./Place.jsx";
import { priceText } from "./priceText.js";
import { goTo, Link } from "./router.jsx";
import { useSwipe } from "./useSwipe.js";

/** A deck of photo cards. The address remembers which one is on top. */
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

  function sendToBack(swipedX = 0) {
    setLastMove({ slug: cafes[top].slug, name: "to-back", swipedX });
    putOnTop((top + 1) % total);
  }

  function showPrevious() {
    const previous = (top - 1 + total) % total;
    setLastMove({ slug: cafes[previous].slug, name: "to-front" });
    putOnTop(previous);
  }

  const { dragX, handlers } = useSwipe(sendToBack);
  const canSwipe = total > 1;

  /** Where the card is while it is dragged, and where a swipe let it go. */
  function cardStyle(cafe, depth) {
    if (depth === 0 && dragX !== null) {
      return { "--drag-x": `${dragX}px` };
    }
    if (lastMove?.slug === cafe.slug && lastMove.swipedX) {
      return {
        "--drag-x": `${lastMove.swipedX}px`,
        "--throw-side": Math.sign(lastMove.swipedX),
      };
    }
    return undefined;
  }

  return (
    <div className="explore">
      {/* The deck says enough. Screen readers still get the title. */}
      <h1 className="only-for-screen-readers">Explore</h1>
      <div className="explore-doodle">
        <p>Where shall we sit today?</p>
        <img src={cupSeat} alt="" className="sticker" />
      </div>
      <ul className="deck">
        {cafes.map((cafe, position) => {
          const depth = (position - top + total) % total;
          return (
            <li
              key={cafe.slug}
              className="deck-card"
              data-depth={Math.min(depth, 3)}
              data-move={lastMove?.slug === cafe.slug ? lastMove.name : null}
              data-dragging={(depth === 0 && dragX !== null) || null}
              style={cardStyle(cafe, depth)}
              {...(canSwipe ? handlers : {})}
              // Cards below the top one can't be read, clicked or tabbed to.
              inert={depth > 0}
            >
              <Link to={`/cafes/${cafe.slug}`} className="cafe-card">
                <CafePhoto photo={findPhoto(cafe.slug)} />
                <p className="cafe-name">{cafe.name}</p>
                <Place area={cafe.area} />
                <p className="price-tag">
                  {priceText(cafe.price_lkr)}
                  {cafe.price_lkr !== null && (
                    <span className="only-for-screen-readers"> per person</span>
                  )}
                </p>
              </Link>
            </li>
          );
        })}
      </ul>
      {canSwipe && <p className="swipe-hint">Swipe the polaroids</p>}
      <div className="deck-buttons">
        {canSwipe && (
          <button
            type="button"
            className="quiet-button"
            aria-label="Previous"
            onClick={showPrevious}
          >
            <Arrow />
          </button>
        )}
        <p className="counter" role="status">
          {top + 1} of {total}
          <span className="only-for-screen-readers">: {cafes[top].name}</span>
        </p>
        {canSwipe && (
          <button
            type="button"
            aria-label="Next cafe"
            onClick={() => sendToBack()}
          >
            <Arrow />
          </button>
        )}
      </div>
    </div>
  );
}

/** A hand-drawn arrow. It points right; CSS turns the first one around. */
function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 44 24" aria-hidden="true">
      <path d="M3 14C14 9 27 9 40 12M30 4c3 4 6 6 10 8-5 2-8 5-10 9" />
    </svg>
  );
}

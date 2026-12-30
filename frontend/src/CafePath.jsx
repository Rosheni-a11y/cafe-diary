import { useEffect, useRef, useState } from "react";

import CafeCard from "./CafeCard.jsx";
import Pin from "./Pin.jsx";
import { goTo } from "./router.jsx";

/** All cafes along a dotted path, for phones. Scrolling is the only move. */
export default function CafePath({ cafes, topSlug }) {
  // Only the cafe we came back from. Later address changes must not scroll.
  const [returnSlug] = useState(topSlug);
  const returnCard = useRef(null);

  useEffect(() => {
    // After App has scrolled the new page to the top.
    const frame = requestAnimationFrame(() =>
      returnCard.current?.scrollIntoView({ block: "center" }),
    );
    return () => cancelAnimationFrame(frame);
  }, []);

  /** So the browser's Back button also returns to this card. */
  function rememberCard(slug) {
    goTo(`/explore?cafe=${slug}`, { replace: true });
  }

  return (
    <>
      <ul className="cafe-path">
        {cafes.map((cafe, position) => (
          <li
            key={cafe.slug}
            // The first card is already in view, below the drawing.
            ref={position > 0 && cafe.slug === returnSlug ? returnCard : null}
            onClickCapture={() => rememberCard(cafe.slug)}
          >
            <PathPiece />
            <CafeCard cafe={cafe} />
          </li>
        ))}
      </ul>
      {/* Every piece of the path changes sides, so the end does too. */}
      <p className="path-end" data-side={cafes.length % 2 ? "left" : "right"}>
        <Pin width={44} />
        <span>More cafes soon...</span>
      </p>
    </>
  );
}

/** From the top right to the bottom left. CSS mirrors every second one. */
function PathPiece() {
  return (
    <svg
      className="path-piece"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d="M84 0C84 12 95 20 94 45S96 84 76 91 16 90 16 100" />
    </svg>
  );
}

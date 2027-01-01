import { useEffect, useId, useRef, useState } from "react";

import Arrow from "./Arrow.jsx";
import { Link } from "./router.jsx";
import { useSwipe } from "./useSwipe.js";

/**
 * The links to a cafe's pages. On wide screens they are a drawer at the side:
 * open on the first page, and put away on the others until you pull it out.
 * Small screens always show them, as a row that scrolls sideways.
 */
export default function CafeNav({ cafe, parts, currentSlug }) {
  const listRef = useRef(null);
  const listId = useId();
  // Remembers the page too, so a click or pull only counts for that page.
  const [choice, setChoice] = useState(null);
  const isOpen =
    choice?.slug === currentSlug ? choice.isOpen : currentSlug === null;
  const setIsOpen = (open) => setChoice({ slug: currentSlug, isOpen: open });
  const { dragX, handlers } = useSwipe((distance) => setIsOpen(distance < 0));

  useEffect(() => {
    // The link of this page may be off the screen on a phone.
    const list = listRef.current;
    const current = list.querySelector("[aria-current]").parentElement;
    list.scrollLeft =
      current.offsetLeft - (list.clientWidth - current.offsetWidth) / 2;
  }, [currentSlug]);

  const home = `/cafes/${cafe.slug}`;
  const links = [
    { slug: null, title: "About", to: home },
    ...parts.map((part) => ({ ...part, to: `${home}/${part.slug}` })),
  ];

  return (
    <nav className="cafe-nav" aria-label={cafe.name}>
      <Link to={`/explore?cafe=${cafe.slug}`} className="button back">
        <Arrow />
        <span>Back to the cafes</span>
      </Link>
      <div
        className="links-drawer"
        data-open={isOpen}
        data-dragged={dragX !== null}
        style={{ "--drag-x": `${dragX ?? 0}px` }}
      >
        <button
          type="button"
          className="drawer-handle"
          aria-expanded={isOpen}
          aria-controls={listId}
          onClick={() => setIsOpen(!isOpen)}
          {...handlers}
        >
          <Arrow />
          <span>Pages</span>
        </button>
        <ul ref={listRef} id={listId}>
          {links.map(({ slug, title, to }) => (
            <li key={to}>
              <Link
                to={to}
                aria-current={slug === currentSlug ? "page" : undefined}
              >
                {title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

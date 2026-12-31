import { useEffect, useRef } from "react";

import { Link } from "./router.jsx";

/** The bar at the top of a cafe's pages. On a phone it scrolls sideways. */
export default function CafeNav({ cafe, parts, currentSlug }) {
  const listRef = useRef(null);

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
        Back to the cafes
      </Link>
      <ul ref={listRef}>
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
    </nav>
  );
}

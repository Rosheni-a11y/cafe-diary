import { useEffect, useRef } from "react";

import { getCafeParts } from "./cafeParts.jsx";
import CafePage from "./CafePage.jsx";
import ExplorePage from "./ExplorePage.jsx";
import HandUnderline from "./HandUnderline.jsx";
import LandingPage from "./LandingPage.jsx";
import { Link, useAddress } from "./router.jsx";
import { useCafes } from "./useCafes.js";

const DIARY_NAME = "The Corner Seat";
const HOME_TITLE = `${DIARY_NAME} | My Sri Lanka Cafe Diary`;

function Message({ children, linkTo, linkText }) {
  return (
    <div className="message">
      <h1>{children}</h1>
      <Link to={linkTo} className="button">
        {linkText}
      </Link>
    </div>
  );
}

function choosePage(address, cafes) {
  // For example /cafes/neko-and-kopi or /cafes/neko-and-kopi/map
  const [, cafeSlug, partSlug] =
    address.pathname.match(/^\/cafes\/([^/]+)(?:\/([^/]+))?\/?$/) ?? [];
  const isExplore = /^\/explore\/?$/.test(address.pathname);

  if (isExplore && cafes.length === 0) {
    return {
      title: "Explore",
      page: (
        <Message linkTo="/" linkText="Go to the start">
          There are no cafes in the diary yet
        </Message>
      ),
    };
  }
  if (isExplore) {
    const topSlug = address.searchParams.get("cafe");
    return {
      title: "Explore",
      page: <ExplorePage cafes={cafes} topSlug={topSlug} />,
    };
  }

  const cafe = cafes.find(({ slug }) => slug === cafeSlug);
  const parts = cafe ? getCafeParts(cafe) : [];
  const part = parts.find(({ slug }) => slug === partSlug);
  if (cafe && (part || !partSlug)) {
    return {
      title: part ? `${part.title} | ${cafe.name}` : cafe.name,
      page: <CafePage cafe={cafe} parts={parts} part={part} />,
      // These pages have their own bar, with a back link.
      hidesTopBar: true,
    };
  }
  return {
    title: "Not found",
    page: (
      <Message linkTo="/explore" linkText="See the cafes">
        {cafeSlug && !cafe
          ? "This cafe isn’t in the diary"
          : "This page doesn’t exist"}
      </Message>
    ),
  };
}

export default function App() {
  const address = useAddress();
  const { status, cafes, tryAgain } = useCafes();
  const mainRef = useRef(null);
  const lastPath = useRef(address.pathname);

  const isLanding = address.pathname === "/";
  const { title, page, hidesTopBar } =
    !isLanding && status === "ready" ? choosePage(address, cafes) : {};

  useEffect(() => {
    document.title = title ? `${title} | ${DIARY_NAME}` : HOME_TITLE;
  }, [title]);

  useEffect(() => {
    if (lastPath.current === address.pathname) return;
    lastPath.current = address.pathname;
    // A real page load does this itself. Screen readers and keyboards need it.
    window.scrollTo(0, 0);
    mainRef.current.focus({ preventScroll: true });
  }, [address.pathname]);

  return (
    <>
      {!isLanding && !hidesTopBar && (
        <header className="top-bar">
          <Link to="/">
            The Corner <HandUnderline>Seat</HandUnderline>
          </Link>
        </header>
      )}
      <main ref={mainRef} tabIndex={-1}>
        {isLanding && <LandingPage cafes={cafes} />}
        {!isLanding && status === "loading" && (
          <p className="message" role="status">
            Opening the diary...
          </p>
        )}
        {!isLanding && status === "error" && (
          <div className="message" role="alert">
            <p>The cafes didn’t load. Check your internet, then try again.</p>
            <button type="button" onClick={tryAgain}>
              Try again
            </button>
          </div>
        )}
        {page}
      </main>
    </>
  );
}

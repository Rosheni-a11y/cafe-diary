import { useEffect, useRef } from "react";

import CafePage from "./CafePage.jsx";
import ExplorePage from "./ExplorePage.jsx";
import LandingPage from "./LandingPage.jsx";
import { Link, useAddress } from "./router.jsx";
import { useCafes } from "./useCafes.js";

const DIARY_NAME = "My Sri Lanka Cafe Diary";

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
  const cafeSlug = address.pathname.match(/^\/cafes\/([^/]+)\/?$/)?.[1];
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
  if (cafe) return { title: cafe.name, page: <CafePage cafe={cafe} /> };
  return {
    title: "Not found",
    page: (
      <Message linkTo="/explore" linkText="See the cafes">
        {cafeSlug ? "This cafe isn’t in the diary" : "This page doesn’t exist"}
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
  const { title, page } =
    !isLanding && status === "ready" ? choosePage(address, cafes) : {};

  useEffect(() => {
    document.title = title ? `${title} | ${DIARY_NAME}` : DIARY_NAME;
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
      {!isLanding && (
        <header className="top-bar">
          <Link to="/">{DIARY_NAME}</Link>
        </header>
      )}
      <main ref={mainRef} tabIndex={-1}>
        {isLanding && <LandingPage />}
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

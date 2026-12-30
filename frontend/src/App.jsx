import { useEffect, useState } from "react";

import { fetchCafes } from "./api.js";
import CafeCard from "./CafeCard.jsx";
import coffeeDrawing from "./drawings/coffee.svg";
import HandUnderline from "./HandUnderline.jsx";

export default function App() {
  const [status, setStatus] = useState("loading");
  const [cafes, setCafes] = useState([]);
  const [attempt, setAttempt] = useState(1);

  useEffect(() => {
    // If the page closes or tries again, ignore the old answer.
    let ignore = false;

    fetchCafes()
      .then((loaded) => {
        if (ignore) return;
        setCafes(loaded);
        setStatus("ready");
      })
      .catch(() => {
        if (!ignore) setStatus("error");
      });

    return () => {
      ignore = true;
    };
  }, [attempt]);

  function tryAgain() {
    setStatus("loading");
    setAttempt(attempt + 1);
  }

  return (
    <>
      <header className="cover">
        <h1>
          My Sri Lanka Cafe <HandUnderline>Diary</HandUnderline>
        </h1>
        {/* Empty alt: the drawing is decoration, so screen readers skip it. */}
        <img src={coffeeDrawing} alt="" width="1024" height="768" />
      </header>
      <main>
        <div role="status">
          {status === "loading" && (
            <p className="message">Opening the diary...</p>
          )}
          {status === "ready" && cafes.length === 0 && (
            <p className="message">There are no cafes in the diary yet.</p>
          )}
        </div>
        {status === "error" && (
          <div className="message" role="alert">
            <p>The cafes didn’t load. Check your internet, then try again.</p>
            <button type="button" onClick={tryAgain}>
              Try again
            </button>
          </div>
        )}
        {status === "ready" && cafes.length > 0 && (
          <ul className="pages">
            {cafes.map((cafe) => (
              <CafeCard key={cafe.id} cafe={cafe} />
            ))}
          </ul>
        )}
      </main>
    </>
  );
}

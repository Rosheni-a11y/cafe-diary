import { useEffect, useState } from "react";

import { fetchCafes } from "./api.js";
import { addSlugs } from "./slugs.js";

/** Loads the cafes once, and again when tryAgain is called. */
export function useCafes() {
  const [status, setStatus] = useState("loading");
  const [cafes, setCafes] = useState([]);
  const [attempt, setAttempt] = useState(1);

  useEffect(() => {
    // If the page closes or tries again, ignore the old answer.
    let ignore = false;

    fetchCafes()
      .then((loaded) => {
        if (ignore) return;
        setCafes(addSlugs(loaded));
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

  return { status, cafes, tryAgain };
}

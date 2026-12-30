import { useSyncExternalStore } from "react";

// The same width as in styles.css, where the wider layout starts at 48rem.
const PHONE = "(max-width: 47.99rem)";

function subscribe(onChange) {
  const query = window.matchMedia(PHONE);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/** True on a narrow screen. It also changes when the phone is turned. */
export function useIsPhone() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(PHONE).matches,
  );
}

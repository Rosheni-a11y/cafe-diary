import { useSyncExternalStore } from "react";

// A tiny router: three pages don't need a whole library.

function subscribe(onChange) {
  window.addEventListener("popstate", onChange);
  return () => window.removeEventListener("popstate", onChange);
}

/** The current address, for example "/explore?cafe=neko-and-kopi". */
export function useAddress() {
  const address = useSyncExternalStore(
    subscribe,
    () => window.location.pathname + window.location.search,
  );
  return new URL(address, window.location.origin);
}

/** With replace, the browser's Back button skips the old address. */
export function goTo(address, { replace = false } = {}) {
  window.history[replace ? "replaceState" : "pushState"](null, "", address);
  window.dispatchEvent(new PopStateEvent("popstate"));
}

export function Link({ to, ...rest }) {
  function open(event) {
    // Let the browser handle "open in a new tab".
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault();
    goTo(to);
  }

  return <a href={to} onClick={open} {...rest} />;
}

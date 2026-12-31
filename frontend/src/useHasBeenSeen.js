import { useEffect, useState } from "react";

/** Turns true, and stays true, once most of the element is on the screen. */
export function useHasBeenSeen(elementRef) {
  const [hasBeenSeen, setHasBeenSeen] = useState(false);

  useEffect(() => {
    if (hasBeenSeen) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setHasBeenSeen(true);
      },
      { threshold: 0.6 },
    );
    observer.observe(elementRef.current);
    return () => observer.disconnect();
  }, [elementRef, hasBeenSeen]);

  return hasBeenSeen;
}

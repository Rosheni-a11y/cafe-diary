import { useEffect, useState } from "react";

const PIXELS_PER_SECOND = 35;

/**
 * Glides a sideways row along, without an end. The row must hold the same
 * items several times: after one full set it jumps back, and nobody sees it.
 * It waits while isPaused is true, and then goes on by itself.
 */
export function useAutoScroll(listRef, itemsPerSet, isPaused) {
  // People who asked their device for less motion start with it off.
  const [isMoving, setIsMoving] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    if (!isMoving || isPaused) return undefined;
    const list = listRef.current;
    // Browsers round scrollLeft, so the exact position is kept here.
    let position = list.scrollLeft;
    let lastTime = null;
    let frame = requestAnimationFrame(glide);

    function glide(time) {
      const seconds = lastTime === null ? 0 : (time - lastTime) / 1000;
      lastTime = time;
      frame = requestAnimationFrame(glide);

      const wasScrolledByHand = Math.abs(list.scrollLeft - position) > 1;
      if (wasScrolledByHand) {
        position = list.scrollLeft;
        return;
      }
      // Don't move a photo away while the keyboard is on it.
      if (list.querySelector(":focus-visible")) return;

      const setWidth =
        list.children[itemsPerSet].offsetLeft - list.children[0].offsetLeft;
      // A hidden tab can sleep for minutes. Don't jump ahead after that.
      position += Math.min(seconds, 0.1) * PIXELS_PER_SECOND;
      if (setWidth > 0 && position >= setWidth) position -= setWidth;
      list.scrollLeft = position;
    }

    return () => cancelAnimationFrame(frame);
  }, [isMoving, isPaused, itemsPerSet, listRef]);

  return [isMoving, setIsMoving];
}

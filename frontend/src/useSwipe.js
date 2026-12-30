import { useRef, useState } from "react";

// Fingers wobble, so a tiny movement still counts as a tap.
const DRAG_STARTS_AT = 8;
const SWIPE_STARTS_AT = 60;

/**
 * Lets a finger or mouse drag something sideways.
 * Calls onSwipe with the distance in pixels when it is dragged far enough.
 * dragX is null when nothing is being dragged.
 */
export function useSwipe(onSwipe) {
  const startX = useRef(null);
  const wasDragged = useRef(false);
  const [dragX, setDragX] = useState(null);

  function stop() {
    startX.current = null;
    setDragX(null);
  }

  function onPointerDown(event) {
    // Ignore a second finger and the right mouse button.
    if (!event.isPrimary || event.button !== 0) return;
    startX.current = event.clientX;
    wasDragged.current = false;
  }

  function onPointerMove(event) {
    if (startX.current === null || !event.isPrimary) return;
    // The mouse button was let go somewhere we couldn't see it.
    if (event.buttons === 0) {
      stop();
      return;
    }

    const distance = event.clientX - startX.current;
    if (!wasDragged.current) {
      if (Math.abs(distance) < DRAG_STARTS_AT) return;
      wasDragged.current = true;
      // Keeps the drag going when the pointer leaves the card.
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    setDragX(distance);
  }

  function onPointerUp(event) {
    if (startX.current === null || !event.isPrimary) return;
    const distance = event.clientX - startX.current;
    stop();
    if (wasDragged.current && Math.abs(distance) >= SWIPE_STARTS_AT) {
      onSwipe(distance);
    }
  }

  function onClickCapture(event) {
    // Browsers send a click after a mouse drag, which would open the link.
    // Clicks from the keyboard have detail 0 and must always work.
    if (wasDragged.current && event.detail > 0) {
      event.preventDefault();
      event.stopPropagation();
    }
  }

  const handlers = {
    onPointerDown,
    onPointerMove,
    onPointerUp,
    onPointerCancel: stop,
    onClickCapture,
    // Stops the browser's own "drag this link or picture away".
    onDragStart: (event) => event.preventDefault(),
  };

  return { dragX, handlers };
}

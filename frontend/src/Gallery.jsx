import { useRef, useState } from "react";

import Dialog, { showDialog } from "./Dialog.jsx";
import { useAutoScroll } from "./useAutoScroll.js";

// Enough polaroids to fill a very wide screen and still have some to glide to.
const MIN_POLAROIDS = 24;

/** Polaroids that move by themselves. Tapping one shows it big. */
export default function Gallery({ photos }) {
  const listRef = useRef(null);
  const dialogRef = useRef(null);
  const [bigPhoto, setBigPhoto] = useState(photos[0]);
  const [isBigPhotoOpen, setIsBigPhotoOpen] = useState(false);
  const [isTouched, setIsTouched] = useState(false);
  const [isMoving, setIsMoving] = useAutoScroll(
    listRef,
    photos.length,
    isBigPhotoOpen || isTouched,
  );

  const copies = Math.max(2, Math.ceil(MIN_POLAROIDS / photos.length));
  const polaroids = Array.from({ length: copies }, () => photos).flat();

  function openPhoto(photo) {
    setBigPhoto(photo);
    setIsBigPhotoOpen(true);
    showDialog(dialogRef);
  }

  return (
    <>
      <ul
        ref={listRef}
        className="gallery"
        onTouchStart={() => setIsTouched(true)}
        onTouchEnd={() => setIsTouched(false)}
        onTouchCancel={() => setIsTouched(false)}
      >
        {polaroids.map((photo, position) => {
          // Screen readers and the Tab key should meet every photo only once.
          const isCopy = position >= photos.length;
          return (
            <li key={position} aria-hidden={isCopy}>
              <button
                type="button"
                tabIndex={isCopy ? -1 : undefined}
                onClick={() => openPhoto(photo)}
              >
                <img src={photo.url} alt={photo.description} loading="lazy" />
              </button>
            </li>
          );
        })}
      </ul>
      {/* Some people can't read while things move, so a way to stop must stay. */}
      <button
        type="button"
        className="quiet-button only-with-keyboard gallery-switch"
        onClick={() => setIsMoving(!isMoving)}
      >
        {isMoving ? "Stop moving" : "Move by itself"}
      </button>
      <Dialog
        dialogRef={dialogRef}
        title="Photo"
        className="big-photo"
        onClose={() => setIsBigPhotoOpen(false)}
      >
        <img src={bigPhoto.url} alt={bigPhoto.description} />
      </Dialog>
    </>
  );
}

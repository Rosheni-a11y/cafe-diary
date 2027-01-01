import { useId } from "react";

/** Opens a Dialog. The title gets the focus, so a long one starts at the top. */
export function showDialog(dialogRef) {
  dialogRef.current.showModal();
  dialogRef.current.querySelector("h2").focus();
}

/**
 * A popup. The browser's own <dialog> keeps the keyboard inside, closes with
 * Escape and gives the focus back to the button that opened it.
 */
export default function Dialog({
  dialogRef,
  title,
  className = "",
  children,
  ...rest
}) {
  const titleId = useId();
  const close = () => dialogRef.current.close();

  function closeFromOutside(event) {
    // Everything inside is covered by .popup-paper, so this is the backdrop.
    if (event.target === dialogRef.current) close();
  }

  return (
    <dialog
      ref={dialogRef}
      className={`popup ${className}`}
      aria-labelledby={titleId}
      onClick={closeFromOutside}
      {...rest}
    >
      <div className="popup-paper">
        <h2 id={titleId} tabIndex={-1}>
          {title}
        </h2>
        {children}
        {/* A tap outside closes it. A keyboard or screen reader can't do that. */}
        <button type="button" className="only-with-keyboard" onClick={close}>
          Close
        </button>
      </div>
    </dialog>
  );
}

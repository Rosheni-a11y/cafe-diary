import { useEffect, useRef } from "react";
import { annotate } from "rough-notation";

const COFFEE = "#80513a";

/** Underlines its text as if with a pen. Only decoration. */
export default function HandUnderline({ children }) {
  const textRef = useRef(null);

  useEffect(() => {
    let line;
    let removed = false;

    async function draw() {
      // The line is measured from the text, so the font must load first.
      await document.fonts?.ready;
      if (removed) return;
      line = annotate(textRef.current, {
        type: "underline",
        color: COFFEE,
        strokeWidth: 3,
        padding: 0,
        animate: false,
      });
      line.show();
    }
    draw();

    return () => {
      removed = true;
      line?.remove();
    };
  }, []);

  return (
    <span ref={textRef} className="handwritten">
      {children}
    </span>
  );
}

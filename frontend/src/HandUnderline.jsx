import { useEffect, useRef } from "react";
import { annotate } from "rough-notation";

const CHERRY = "#b3261e";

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
        color: CHERRY,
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
    <span ref={textRef} className="hand-underlined">
      {children}
    </span>
  );
}

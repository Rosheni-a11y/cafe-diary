import { useEffect, useRef } from "react";

const SCRIPT_URL =
  "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

// Cloudflare's normal box can't get smaller than this.
const MIN_WIDTH = 300;

let loading = null;

/** Loads Cloudflare's script once, and only when somebody opens the form. */
function loadTurnstile() {
  loading ??= new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = SCRIPT_URL;
    script.onload = () => resolve(window.turnstile);
    script.onerror = () => {
      // Forget this try, so opening the form again can try again.
      loading = null;
      script.remove();
      reject(new Error("The bot check didn't load"));
    };
    document.head.append(script);
  });
  return loading;
}

/**
 * Cloudflare Turnstile: checks that a visitor is a person. onToken gets a
 * code for the backend, or null when the code is too old. A code works once.
 */
export default function BotCheck({ siteKey, onToken, onError }) {
  const boxRef = useRef(null);

  useEffect(() => {
    let removeWidget = null;
    let isClosed = false;

    loadTurnstile()
      .then((turnstile) => {
        if (isClosed) return;
        const widgetId = turnstile.render(boxRef.current, {
          sitekey: siteKey,
          theme: "light",
          size: boxRef.current.clientWidth < MIN_WIDTH ? "compact" : "flexible",
          callback: onToken,
          "expired-callback": () => onToken(null),
          "error-callback": onError,
        });
        removeWidget = () => turnstile.remove(widgetId);
      })
      .catch(() => {
        if (!isClosed) onError();
      });

    return () => {
      isClosed = true;
      removeWidget?.();
    };
  }, [siteKey, onToken, onError]);

  return <div ref={boxRef} className="bot-check" />;
}

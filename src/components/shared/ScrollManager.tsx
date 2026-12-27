import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Resets scrolling on route changes and scrolls to in-page anchors (e.g.
 * `/demo/up/clinic#specialities`). Templates are lazily loaded, so when the
 * target section is not in the DOM yet this waits for it to render before
 * scrolling (and falls back to the top if it never appears).
 */
export function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }

    const id = decodeURIComponent(hash.slice(1));
    let settled = false;
    let frame = 0;
    let timeout = 0;
    const observer = new MutationObserver(attempt);

    function finish() {
      settled = true;
      observer.disconnect();
      window.clearTimeout(timeout);
    }

    function attempt() {
      if (settled) return;
      const target = document.getElementById(id);
      if (!target) return;
      target.scrollIntoView({ block: "start" });
      finish();
    }

    observer.observe(document.body, { childList: true, subtree: true });
    frame = window.requestAnimationFrame(attempt);
    timeout = window.setTimeout(() => {
      observer.disconnect();
      if (!document.getElementById(id)) window.scrollTo(0, 0);
    }, 4000);

    return () => {
      settled = true;
      observer.disconnect();
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timeout);
    };
  }, [pathname, hash]);

  return null;
}

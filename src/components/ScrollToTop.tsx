import { useEffect } from "react";
import { useLocation } from "react-router";

/** Reset scroll to top on route change (skips hash navigation). */
export function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname, hash]);
  return null;
}

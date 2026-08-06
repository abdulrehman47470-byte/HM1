import { useEffect } from 'react';
import { useLocation } from 'react-router';

// Every route change should land the visitor at the top of the new page,
// not wherever the browser last happened to scroll to on the previous one.
export default function ScrollToTop() {
  const { pathname } = useLocation();

  // Stop the browser restoring the previous scroll position on its own
  // (e.g. back/forward navigation) before our effect below runs.
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  useEffect(() => {
    if (window.__lenis) {
      window.__lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [pathname]);

  return null;
}

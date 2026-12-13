import { useEffect } from 'react';
import Lenis from 'lenis';
import { inView } from 'motion';
import 'lenis/dist/lenis.css';

const easeOut = (t: number) => 1 - (1 - t) ** 4;

export function useLandingMotion() {
  useEffect(() => {
    const root = document.documentElement;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let cleanup = () => {};

    function configure() {
      cleanup();
      if (preference.matches) return;

      const lenis = new Lenis({ autoRaf: true, lerp: 0.09, wheelMultiplier: 0.94, syncTouch: false });
      const stopWatching = inView('[data-reveal]', (element) => {
        element.setAttribute('data-revealed', '');
      }, { amount: 0.12 });
      root.classList.add('landing-motion');

      function followAnchor(event: MouseEvent) {
        if (event.defaultPrevented || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
        const link = event.target instanceof Element ? event.target.closest('a[href^="#"]') : null;
        if (!(link instanceof HTMLAnchorElement) || link.target || link.hasAttribute('download')) return;
        const target = document.getElementById(link.hash.slice(1));
        if (!target) return;

        event.preventDefault();
        if (window.location.hash !== link.hash) history.pushState(null, '', link.hash);
        target.focus({ preventScroll: true });
        lenis.scrollTo(target, { duration: 0.95, easing: easeOut });
      }

      // Stop a glide on Back/Forward so it can't fight native scroll restoration.
      function stopGlide() {
        lenis.scrollTo(window.scrollY, { immediate: true });
      }

      document.addEventListener('click', followAnchor);
      window.addEventListener('popstate', stopGlide);
      cleanup = () => {
        root.classList.remove('landing-motion');
        stopWatching();
        lenis.destroy();
        document.removeEventListener('click', followAnchor);
        window.removeEventListener('popstate', stopGlide);
      };
    }

    configure();
    preference.addEventListener('change', configure);
    return () => {
      cleanup();
      preference.removeEventListener('change', configure);
    };
  }, []);
}

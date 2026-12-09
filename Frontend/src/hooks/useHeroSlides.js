import { useCallback, useEffect, useRef, useState } from 'react';
import prefersReducedMotion from './usePrefersReducedMotion';

const DURATION = 5500;

export default function useHeroSlides(count) {
  const [active, setActive] = useState(0);
  const [restartKey, setRestartKey] = useState(0);
  const timer = useRef(null);

  const goTo = useCallback((i) => {
    setActive(i);
    setRestartKey((k) => k + 1); 
  }, []);

  useEffect(() => {
    if (count < 2 || prefersReducedMotion()) return undefined;

    const start = () => {
      timer.current = window.setInterval(() => setActive((i) => (i + 1) % count), DURATION);
    };
    const stop = () => window.clearInterval(timer.current);
    const onVisibility = () => {
      stop();
      if (!document.hidden) start();
    };

    start();
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      stop();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [count, restartKey]);

  return { active, goTo };
}

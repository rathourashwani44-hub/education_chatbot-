import { useEffect, useRef, useState } from 'react';
import useInView from '../../hooks/useInView';

/** Number that counts up from 0 to `value` when scrolled into view. */
export default function Counter({ value, duration = 1600 }) {
  const ref = useRef(null);
  const seen = useInView(ref);
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!seen) return undefined;
    let raf;
    let start = null;
    const step = (ts) => {
      if (start === null) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(value * eased));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [seen, value, duration]);

  return <span ref={ref}>{n.toLocaleString()}</span>;
}

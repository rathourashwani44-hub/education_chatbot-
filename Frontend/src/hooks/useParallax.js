import { useEffect } from 'react';
import prefersReducedMotion from './usePrefersReducedMotion';

export default function useParallax(scopeRef) {
  useEffect(() => {
    const scope = scopeRef.current;
    if (!scope || prefersReducedMotion()) return undefined;
    const floaters = Array.from(scope.querySelectorAll('.floater'));
    if (!floaters.length) return undefined;

    let targetX = 0, targetY = 0, curX = 0, curY = 0, raf = null;

    const loop = () => {
      curX += (targetX - curX) * 0.08;
      curY += (targetY - curY) * 0.08;
      floaters.forEach((f) => {
        const depth = parseFloat(f.getAttribute('data-depth')) || 20;
        f.style.transform = `translate3d(${-curX * depth}px,${-curY * depth}px,0)`;
      });
      raf =
        Math.abs(targetX - curX) > 0.001 || Math.abs(targetY - curY) > 0.001
          ? requestAnimationFrame(loop)
          : null;
    };

    const onMove = (e) => {
      const r = scope.getBoundingClientRect();
      targetX = (e.clientX - r.left) / r.width - 0.5;
      targetY = (e.clientY - r.top) / r.height - 0.5;
      if (!raf) loop();
    };
    const onLeave = () => {
      targetX = 0;
      targetY = 0;
      if (!raf) loop();
    };

    scope.addEventListener('mousemove', onMove);
    scope.addEventListener('mouseleave', onLeave);
    return () => {
      scope.removeEventListener('mousemove', onMove);
      scope.removeEventListener('mouseleave', onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [scopeRef]);
}

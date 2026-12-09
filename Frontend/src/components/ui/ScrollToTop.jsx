import useScrolledPast from '../../hooks/useScrolledPast';
import prefersReducedMotion from '../../hooks/usePrefersReducedMotion';

export default function ScrollToTop() {
  const show = useScrolledPast(400);

  return (
    <button
      id="toTop"
      className={`to-top${show ? ' is-show' : ''}`}
      type="button"
      aria-label="Scroll back to top"
      onClick={() =>
        window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
      }
    >
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
    </button>
  );
}

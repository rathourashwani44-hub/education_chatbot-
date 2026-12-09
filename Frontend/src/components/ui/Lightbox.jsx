import { useEffect, useRef, useState } from 'react';

const Icon = ({ children }) => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);

/**
 * Image viewer. `index` is the open item (or null when closed).
 * Keyboard: Esc closes, ←/→ browse. Touch: swipe left/right.
 */
export default function Lightbox({ items, index, onClose, onChange }) {
  const isOpen = index !== null;
  const touchX = useRef(0);
  const [loaded, setLoaded] = useState(false);

  const next = () => onChange((index + 1) % items.length);
  const prev = () => onChange((index - 1 + items.length) % items.length);

  // keyboard + scroll lock
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') onChange((index + 1) % items.length);
      else if (e.key === 'ArrowLeft') onChange((index - 1 + items.length) % items.length);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, index, items.length, onClose, onChange]);

  // fade the image in once it has loaded
  useEffect(() => {
    if (!isOpen) return undefined;
    setLoaded(false);
    const pre = new Image();
    pre.onload = () => setLoaded(true);
    pre.src = items[index].src;
    return () => { pre.onload = null; };
  }, [isOpen, index, items]);

  const item = isOpen ? items[index] : null;

  return (
    <div
      className={`lb${isOpen ? ' is-open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onTouchStart={(e) => { touchX.current = e.changedTouches[0].clientX; }}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) (dx < 0 ? next : prev)();
      }}
    >
      <span className="lb-count">{isOpen ? `${index + 1} / ${items.length}` : ''}</span>
      <button className="lb-btn lb-close" type="button" aria-label="Close viewer" onClick={onClose}>
        <Icon><path d="M18 6 6 18M6 6l12 12" /></Icon>
      </button>
      <button className="lb-btn lb-prev" type="button" aria-label="Previous image" onClick={prev}>
        <Icon><path d="M15 18l-6-6 6-6" /></Icon>
      </button>
      <button className="lb-btn lb-next" type="button" aria-label="Next image" onClick={next}>
        <Icon><path d="M9 18l6-6-6-6" /></Icon>
      </button>
      <figure className="lb-figure">
        <img
          className="lb-img"
          alt={item ? item.caption : ''}
          src={loaded && item ? item.src : undefined}
          style={{ opacity: loaded ? 1 : 0 }}
        />
        <figcaption className="lb-caption" style={{ display: item && item.caption ? 'block' : 'none' }}>
          {item ? item.caption : ''}
        </figcaption>
      </figure>
    </div>
  );
}

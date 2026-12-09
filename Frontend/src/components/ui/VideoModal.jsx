import { useEffect } from 'react';

/**
 * Bootstrap-styled video modal. The iframe only exists while open,
 * so the video stops playing as soon as the modal closes.
 */
export default function VideoModal({ open, onClose, src, title }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.classList.add('modal-open');
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.classList.remove('modal-open');
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  const url = `${src}${src.includes('?') ? '&' : '?'}autoplay=1&rel=0`;

  return (
    <>
      <div
        className="modal fade show video-modal"
        style={{ display: 'block' }}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content">
            <button
              type="button"
              className="btn-close btn-close-white position-absolute top-0 end-0 m-3"
              style={{ zIndex: 5 }}
              aria-label="Close"
              onClick={onClose}
            ></button>
            <div className="ratio ratio-16x9">
              <iframe
                src={url}
                title={title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      </div>
      <div className="modal-backdrop fade show"></div>
    </>
  );
}

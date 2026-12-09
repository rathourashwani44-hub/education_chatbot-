import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

function Body({ blocks = [] }) {
  return blocks.map((b, i) => {
    if (b.type === 'h2') return <h3 key={i}>{b.text}</h3>;
    if (b.type === 'ul') {
      return (
        <ul key={i}>
          {b.items.map((item) => <li key={item}>{item}</li>)}
        </ul>
      );
    }
    return <p key={i}>{b.text}</p>;
  });
}


export default function BlogModal({ post, onClose }) {
  const closeRef = useRef(null);
  const [imgFailed, setImgFailed] = useState(false);


  useEffect(() => setImgFailed(false), [post]);

  useEffect(() => {
    if (!post) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden'; 
    closeRef.current?.focus();

    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKey);
    };
  }, [post, onClose]);

  if (!post) return null;

  return createPortal(
    <div
      className="blog-overlay"
      onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <article className="blog-modal" role="dialog" aria-modal="true" aria-labelledby="blog-modal-title">
        <button ref={closeRef} type="button" className="blog-modal-close" aria-label="Close article" onClick={onClose}>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        <div className="blog-modal-scroll">
          {post.image && !imgFailed ? (
            <img className="blog-modal-img" src={post.image} alt="" onError={() => setImgFailed(true)} />
          ) : null}

          <div className="blog-modal-inner">
            <span className="b-tag blog-modal-tag">{post.category}</span>
            <h2 id="blog-modal-title">{post.title}</h2>
            <div className="blog-meta blog-modal-meta">
              <span>By {post.author}</span>
              <span>{post.date}</span>
              <span>{post.readTime}</span>
            </div>
            <div className="blog-modal-body">
              <Body blocks={post.body} />
            </div>
          </div>
        </div>
      </article>
    </div>,
    document.body
  );
}

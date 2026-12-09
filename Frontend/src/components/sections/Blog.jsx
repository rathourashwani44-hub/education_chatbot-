import { useCallback, useState } from 'react';
import { BLOG_POSTS } from '../../features/blog/blogs';
import BlogModal from '../../features/blog/BlogModal';

const ICON_BOOK = (
  <svg viewBox="0 0 24 24" width="44" height="44" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z" /><path d="M4 19V5M9 7h7" />
  </svg>
);

/** Photo if the post has one (and it loads), otherwise a coloured placeholder. */
function Thumb({ post }) {
  const [failed, setFailed] = useState(false);
  if (!post.image || failed) {
    return <div className="blog-thumb-fallback" aria-hidden="true">{ICON_BOOK}</div>;
  }
  return <img src={post.image} alt="" loading="lazy" onError={() => setFailed(true)} />;
}

export default function Blog() {
  const [active, setActive] = useState(null);
  const close = useCallback(() => setActive(null), []);

  return (
    <section className="section section-alt" id="blog">
      <div className="container">
        <div className="section-head text-center mx-auto mb-5 reveal">
          <span className="eyebrow is-center justify-content-center">Our Blog</span>
          <h2 className="mb-3">Latest News &amp; <span className="title-accent">Blog</span></h2>
          <p className="text-muted-2 mb-0">Tips, stories and updates from our campus community and faculty.</p>
        </div>

        <div className="row blog-grid g-4">
          {BLOG_POSTS.map((post, i) => (
            <div className="col-12 col-sm-6 col-lg-4 reveal" style={{ transitionDelay: `${(i % 3) * 0.08}s` }} key={post.id}>
              <article className="blog-card">
                <div className="blog-thumb">
                  <Thumb post={post} />
                  <span className="b-tag">{post.category}</span>
                </div>
                <div className="blog-body">
                  <div className="blog-meta">
                    <span>By {post.author}</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3>
                    <button type="button" className="blog-title-btn" onClick={() => setActive(post)}>
                      {post.title}
                    </button>
                  </h3>
                  <p className="blog-excerpt">{post.excerpt}</p>
                  <button type="button" className="read-link" onClick={() => setActive(post)}>
                    Read More
                    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                  </button>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>

      <BlogModal post={active} onClose={close} />
    </section>
  );
}

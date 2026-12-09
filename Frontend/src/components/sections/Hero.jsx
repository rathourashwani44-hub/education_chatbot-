import { useRef } from 'react';
import Counter from '../ui/Counter';
import useHeroSlides from '../../hooks/useHeroSlides';
import useParallax from '../../hooks/useParallax';

const HERO_SLIDES = [
  'https://images.unsplash.com/photo-1627556704302-624286467c65?auto=format&fit=crop&w=1920&q=80',
  'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1920&q=80',
  'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1920&q=80',
];

export default function Hero() {
  const heroRef = useRef(null);
  const { active, goTo } = useHeroSlides(HERO_SLIDES.length);
  useParallax(heroRef);

  return (
    <section className="hero" id="home" ref={heroRef}>
            <div className="hero-slides" aria-hidden="true">
      {HERO_SLIDES.map((src, i) => (
        <div
          key={src}
          className={`hero-slide${i === active ? " is-active" : ""}`}
          style={{ backgroundImage: `url('${src}')` }}
        ></div>
      ))}
    </div>
    <div className="hero-grid" aria-hidden="true"></div>

            {/* Floating elements (move with the mouse) */}
            <div className="floaters" aria-hidden="true">
              <div className="floater fl-1 hide-sm" data-depth="34">
                <span className="chip"><span className="ic"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10 12 5 2 10l10 5 10-5z" /><path d="M6 12v5c0 1 2.7 2.5 6 2.5s6-1.5 6-2.5v-5" /></svg></span>120+ Courses</span>
              </div>
              <div className="floater fl-2 hide-sm" data-depth="22">
                <span className="chip"><span className="ic"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 11 3 3L22 4" /><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" /></svg></span>Accredited</span>
              </div>
              <div className="floater fl-4 hide-sm" data-depth="28">
                <span className="chip"><span className="ic"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.9" /></svg></span>12k+ Students</span>
              </div>
            </div>

            <div className="container">
              <div className="row">
                <div className="col-lg-8 reveal is-in">
                  <span className="eyebrow" style={{ color: "var(--gec-accent)" }}>Welcome to Educhat</span>
                  <h1>Start Your Beautiful<br />And <span className="hl">Bright</span> Future</h1>
                  <p className="lead mb-4">
                    Learn from accredited faculty, study in modern facilities, and graduate with the
                    skills employers actually look for — all on a campus built around your goals.
                  </p>
                  <div className="d-flex flex-wrap gap-3">
                    <a href="#courses" className="btn-gec btn-gec-primary">
                      Explore Courses
                      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                    </a>
                    <a href="#about" className="btn-gec btn-gec-ghost">Learn More</a>
                  </div>

                  <div className="hero-stats">
                    <div>
                      <div className="num"><Counter value={120} />+</div>
                      <div className="lbl">Courses Offered</div>
                    </div>
                    <div>
                      <div className="num"><Counter value={93} /></div>
                      <div className="lbl">Expert Lecturers</div>
                    </div>
                    <div>
                      <div className="num"><Counter value={98} />%</div>
                      <div className="lbl">Graduate Success</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="hero-dots">
      {HERO_SLIDES.map((src, i) => (
        <button
          key={src}
          type="button"
          aria-label={`Show slide ${i + 1}`}
          className={i === active ? "is-active" : ""}
          onClick={() => goTo(i)}
        />
      ))}
    </div>
          </section>
  );
}

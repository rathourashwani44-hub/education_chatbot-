export default function Testimonials() {
  return (
    <section className="section section-deep" id="testimonials">
            <div className="container">
              <div className="section-head text-center mx-auto mb-5 reveal">
                <span className="eyebrow is-center justify-content-center">Testimonials</span>
                <h2 className="text-white mb-3">What Our Students <span className="title-accent">Say's</span></h2>
                <p className="text-muted-2 mb-0">Real stories from graduates who built their careers with us.</p>
              </div>

              <div className="row g-4">
                <div className="col-md-6 col-lg-4 reveal">
                  <article className="tst-card">
                    <div className="quote-ic">
                      <svg viewBox="0 0 24 24" width="34" height="34" fill="currentColor"><path d="M7 7h4v4H8.5c0 2 .9 3 2.5 3v3c-3 0-5-2-5-6V7zm9 0h4v4h-2.5c0 2 .9 3 2.5 3v3c-3 0-5-2-5-6V7z" /></svg>
                    </div>
                    <p>The lecturers genuinely cared about my progress. The hands-on projects gave me a portfolio that landed my first job before I'd even graduated.</p>
                    <div className="stars" aria-label="Rated 5 out of 5">★★★★★</div>
                    <div className="tst-person">
                      <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80" alt="Edward Mike" loading="lazy" />
                      <div>
                        <span className="name">Edward Mike</span>
                        <span className="meta">Engineering Graduate</span>
                      </div>
                    </div>
                  </article>
                </div>
                <div className="col-md-6 col-lg-4 reveal" style={{ transitionDelay: ".08s" }}>
                  <article className="tst-card">
                    <div className="quote-ic">
                      <svg viewBox="0 0 24 24" width="34" height="34" fill="currentColor"><path d="M7 7h4v4H8.5c0 2 .9 3 2.5 3v3c-3 0-5-2-5-6V7zm9 0h4v4h-2.5c0 2 .9 3 2.5 3v3c-3 0-5-2-5-6V7z" /></svg>
                    </div>
                    <p>Flexible online courses meant I could keep working while I studied. The support team was always one message away whenever I got stuck.</p>
                    <div className="stars" aria-label="Rated 5 out of 5">★★★★★</div>
                    <div className="tst-person">
                      <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80" alt="Anthony Nicoll" loading="lazy" />
                      <div>
                        <span className="name">Anthony Nicoll</span>
                        <span className="meta">Business Student</span>
                      </div>
                    </div>
                  </article>
                </div>
                <div className="col-md-6 col-lg-4 reveal" style={{ transitionDelay: ".16s" }}>
                  <article className="tst-card">
                    <div className="quote-ic">
                      <svg viewBox="0 0 24 24" width="34" height="34" fill="currentColor"><path d="M7 7h4v4H8.5c0 2 .9 3 2.5 3v3c-3 0-5-2-5-6V7zm9 0h4v4h-2.5c0 2 .9 3 2.5 3v3c-3 0-5-2-5-6V7z" /></svg>
                    </div>
                    <p>The scholarship made my education possible. Four years later I'm doing research I love — none of it would have happened without Eduka.</p>
                    <div className="stars" aria-label="Rated 5 out of 5">★★★★★</div>
                    <div className="tst-person">
                      <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80" alt="Richard Look" loading="lazy" />
                      <div>
                        <span className="name">Richard Look</span>
                        <span className="meta">Biology Graduate</span>
                      </div>
                    </div>
                  </article>
                </div>
              </div>
            </div>
          </section>
  );
}

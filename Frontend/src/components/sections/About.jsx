export default function About() {
  return (
    <section className="section" id="about">
            <div className="container">
              <div className="row align-items-center g-5">
                <div className="col-lg-6 reveal">
                  <div className="about-figure">
                    <div className="img-main ratio ratio-4x3">
                      <img src="https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=1000&q=80" alt="Students collaborating around a study table on campus" loading="lazy" />
                    </div>
                    <div className="img-float ratio ratio-1x1">
                      <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=600&q=80" alt="A small group of students working together on laptops" loading="lazy" />
                    </div>
                    <div className="exp-badge">
                      <div className="big">10</div>
                      <div className="sm">Years of<br />Excellence</div>
                    </div>
                  </div>
                </div>
                <div className="col-lg-6 reveal" style={{ transitionDelay: ".1s" }}>
                  <span className="eyebrow">About Educhat</span>
                  <h2 className="mb-3">Our Education System Inspires You To Do More</h2>
                  <p className="text-muted-2 mb-4">
                    Educhat blends rigorous academics with hands-on learning. From first-year foundations to
                    specialised degrees, every program is designed with industry partners so what you learn
                    maps directly to what your future demands.
                  </p>
                  <ul className="about-list mb-4">
                    <li>
                      <span className="check"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 5 5L20 6" /></svg></span>
                      <span><strong>Industry-aligned curriculum</strong> reviewed every year with employer partners.</span>
                    </li>
                    <li>
                      <span className="check"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 5 5L20 6" /></svg></span>
                      <span><strong>Small cohorts &amp; mentorship</strong> so no student is ever just a number.</span>
                    </li>
                    <li>
                      <span className="check"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 5 5L20 6" /></svg></span>
                      <span><strong>Global exchange programs</strong> and internships on five continents.</span>
                    </li>
                  </ul>
                  <div className="d-flex flex-wrap align-items-center gap-4">
                    <a href="#departments" className="btn-gec btn-gec-primary">Discover More</a>
                    <a href="tel:+11234567890" className="d-inline-flex align-items-center gap-2 text-decoration-none">
                      <span className="d-inline-flex align-items-center justify-content-center" style={{ width: "46px", height: "46px", borderRadius: "50%", background: "var(--gec-accent-2-soft)", color: "var(--gec-accent-2)" }}>
                        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.4-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" /></svg>
                      </span>
                      <span>
                        <span className="d-block small text-muted-2">Call to enroll</span>
                        <strong>+91 703 469 7780</strong>
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>
  );
}

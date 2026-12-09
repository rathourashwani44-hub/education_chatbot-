export default function WhyChoose() {
  return (
    <section className="section section-deep" id="why-choose">
            <div className="container">
              <div className="row g-5 align-items-center">
                <div className="col-lg-6 reveal">
                  <span className="eyebrow is-light">Why Choose Us</span>
                  <h2 className="text-white mb-4">We Are Expert &amp; <span className="title-accent">Do Our Best</span> For Your Goal</h2>
                  <p className="text-white-70 mb-4">From flexible online courses to hands-on labs, we give every student the tools, mentorship and support they need to succeed — at a price that makes sense.</p>

                  <div className="row g-3">
                    <div className="col-sm-6">
                      <div className="why-feature">
                        <span className="w-icon">
                          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c0 1 4 3 6 3s6-2 6-3v-5" /></svg>
                        </span>
                        <div>
                          <h3>Expert Teachers</h3>
                          <p>Faculty with real industry and research experience.</p>
                        </div>
                      </div>
                    </div>
                    <div className="col-sm-6">
                      <div className="why-feature">
                        <span className="w-icon">
                          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" /></svg>
                        </span>
                        <div>
                          <h3>Course Material</h3>
                          <p>Up-to-date resources you can access any time.</p>
                        </div>
                      </div>
                    </div>
                    <div className="col-sm-6">
                      <div className="why-feature">
                        <span className="w-icon">
                          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8M12 17v4" /></svg>
                        </span>
                        <div>
                          <h3>Online Courses</h3>
                          <p>Learn from anywhere, on your own schedule.</p>
                        </div>
                      </div>
                    </div>
                    <div className="col-sm-6">
                      <div className="why-feature">
                        <span className="w-icon">
                          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></svg>
                        </span>
                        <div>
                          <h3>Affordable Price</h3>
                          <p>Quality education with scholarships available.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="col-lg-6 reveal" style={{ transitionDelay: ".1s" }}>
                  <div className="why-figure">
                    <img src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=900&q=80" alt="Students collaborating on campus" loading="lazy" />
                  </div>
                </div>
              </div>
            </div>
          </section>
  );
}

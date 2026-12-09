export default function Offer() {
  return (
    <section className="section offer-band" id="offer" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=1600&q=80')" }}>
            <div className="container">
              <div className="row justify-content-end">
                <div className="col-md-8 col-lg-5">
                  <div className="offer-card reveal">
                    <span className="offer-tag">Limited Time</span>
                    <h2>Our 20% Offer Running — Join Today For Your Course</h2>
                    <p>Enroll this term and save on tuition for any program. Scholarships and flexible payment plans are also available.</p>
                    <a href="#enroll" className="btn-gec btn-gec-dark">Apply Now
                      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>
  );
}

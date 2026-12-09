import DemoForm, { FormNote } from '../ui/DemoForm';


export default function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="container">
        <div className="row g-4 g-lg-5">
          <div className="col-lg-4 col-md-6">
            <a className="brand-logo mb-3" href="#home" style={{ color: "#fff" }}>
              <span className="brand-mark">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10 12 5 2 10l10 5 10-5z" /><path d="M6 12v5c0 1 2.7 2.5 6 2.5s6-1.5 6-2.5v-5" /><path d="M22 10v6" /></svg>
              </span>
              Educhat<span className="brand-dot">.</span>
            </a>
            <p className="small mb-4">
              A future-ready campus delivering accredited programs, expert mentorship, and the
              support students need to graduate career-ready.
            </p>
            <div className="footer-social d-flex gap-2">
              <a href="#" aria-label="Facebook"><svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M13 22v-8h3l1-4h-4V8c0-1.1.3-2 2-2h2V2.1C18.7 2 17.5 2 16.3 2 13.6 2 12 3.7 12 6.7V10H9v4h3v8z" /></svg></a>
              <a href="#" aria-label="X"><svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><path d="M18.9 2H22l-7.4 8.5L23 22h-6.6l-5.2-6.7L5.3 22H2.1l8-9.1L1.6 2h6.8l4.7 6.2zM17.8 20h1.8L7.3 4H5.4z" /></svg></a>
              <a href="#" aria-label="Instagram"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg></a>
              <a href="#" aria-label="YouTube"><svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M23 12s0-3.3-.4-4.8c-.2-.9-.9-1.5-1.7-1.7C19.4 5 12 5 12 5s-7.4 0-8.9.5c-.8.2-1.5.8-1.7 1.7C1 8.7 1 12 1 12s0 3.3.4 4.8c.2.9.9 1.5 1.7 1.7 1.5.5 8.9.5 8.9.5s7.4 0 8.9-.5c.8-.2 1.5-.8 1.7-1.7.4-1.5.4-4.8.4-4.8zM9.8 15.3V8.7l6.2 3.3z" /></svg></a>
            </div>
          </div>

          <div className="col-lg-2 col-md-6 col-6">
            <h5>Quick Links</h5>
            <ul className="footer-links small">
              <li><a href="#about">About Us</a></li>
              <li><a href="#courses">Courses</a></li>
              <li><a href="#teachers">Faculty</a></li>
              <li><a href="#events">Events</a></li>
              <li><a href="#blog">News &amp; Blog</a></li>
            </ul>
          </div>

          <div className="col-lg-2 col-md-6 col-6">
            <h5>Our Campus</h5>
            <ul className="footer-links small">
              <li><a href="#about">Admissions</a></li>
              <li><a href="#departments">Departments</a></li>
              <li><a href="#gallery">Photo Gallery</a></li>
              <li><a href="#testimonials">Student Life</a></li>
              <li><a href="#enroll">Scholarships</a></li>
            </ul>
          </div>

          <div className="col-lg-4 col-md-6">
            <h5>Stay in the loop</h5>
            <p className="small mb-3">Get admission deadlines, events, and scholarship news in your inbox.</p>
            <DemoForm className="newsletter-form mb-4">
              <div className="newsletter-field">
                <input type="email" name="email" placeholder="Your email address" aria-label="Email address" required />
                <button type="submit" aria-label="Subscribe to newsletter">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </button>
              </div>
              <FormNote as="small" className="d-block mt-2 text-amber">Thanks — you're subscribed!</FormNote>
            </DemoForm>
            <ul className="footer-contact small mb-0">
              <li>
                <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
                Ring Road, Surat, India
              </li>
              <li>
                <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.4-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" /></svg>
                <a href="tel:+11234567890">+91 704 369 7780</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom d-flex flex-column flex-md-row align-items-center justify-content-between gap-2">
          <p className="mb-0 small">&copy; {new Date().getFullYear()} Educhat. All rights reserved.</p>
          <p className="mb-0 small"><a href="#">Crafted with care</a> &nbsp;·&nbsp; <a href="https://gecdesigns.com/" target="_blank">By GEC Designs</a></p>
        </div>
      </div>



    </footer>
  );
}

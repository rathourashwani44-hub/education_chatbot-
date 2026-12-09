import { useState } from 'react';
import Lightbox from '../ui/Lightbox';

const GALLERY_ITEMS = [
  {
    src: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1600&q=80',
    caption: 'Group study session in the open library',
  },
  {
    src: 'https://images.unsplash.com/photo-1531545514256-b1400bc00f31?auto=format&fit=crop&w=1600&q=80',
    caption: 'Working through a problem together',
  },
  {
    src: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1600&q=80',
    caption: 'A lecture in the main hall',
  },
  {
    src: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=1600&q=80',
    caption: 'Friends between classes',
  },
  {
    src: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1600&q=80',
    caption: 'Team project in the lab',
  },
  {
    src: 'https://images.unsplash.com/photo-1571260899304-425eee4c7efc?auto=format&fit=crop&w=1600&q=80',
    caption: 'Graduation day celebration',
  },
];

export default function Gallery() {
  const [openIndex, setOpenIndex] = useState(null);
  const onOpen = (i) => setOpenIndex(i);

  return (
    <>
    <section className="section" id="gallery">
            <div className="container">
              <div className="section-head text-center mx-auto mb-5 reveal">
                <span className="eyebrow is-center justify-content-center">Gallery</span>
                <h2 className="mb-3">Our Photo <span className="title-accent">Gallery</span></h2>
                <p className="text-muted-2 mb-0">A glimpse of campus life — click any photo to open the viewer, then use the arrows or your keyboard to browse.</p>
              </div>

              <div className="gallery-grid reveal">
                <a className="gallery-item span-2-row" href="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1600&q=80" onClick={(e) => { e.preventDefault(); onOpen(0); }}>
                  <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80" alt="Students studying together" loading="lazy" />
                  <span className="g-zoom"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8" /><path d="M21 21l-4.3-4.3M11 8v6M8 11h6" /></svg></span>
                </a>
                <a className="gallery-item" href="https://images.unsplash.com/photo-1531545514256-b1400bc00f31?auto=format&fit=crop&w=1600&q=80" onClick={(e) => { e.preventDefault(); onOpen(1); }}>
                  <img src="https://images.unsplash.com/photo-1531545514256-b1400bc00f31?auto=format&fit=crop&w=800&q=80" alt="Students collaborating" loading="lazy" />
                  <span className="g-zoom"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8" /><path d="M21 21l-4.3-4.3M11 8v6M8 11h6" /></svg></span>
                </a>
                <a className="gallery-item span-2-col" href="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1600&q=80" onClick={(e) => { e.preventDefault(); onOpen(2); }}>
                  <img src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1000&q=80" alt="Lecture hall full of students" loading="lazy" />
                  <span className="g-zoom"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8" /><path d="M21 21l-4.3-4.3M11 8v6M8 11h6" /></svg></span>
                </a>
                <a className="gallery-item" href="https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=1600&q=80" onClick={(e) => { e.preventDefault(); onOpen(3); }}>
                  <img src="https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=800&q=80" alt="Students relaxing together" loading="lazy" />
                  <span className="g-zoom"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8" /><path d="M21 21l-4.3-4.3M11 8v6M8 11h6" /></svg></span>
                </a>
                <a className="gallery-item" href="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1600&q=80" onClick={(e) => { e.preventDefault(); onOpen(4); }}>
                  <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80" alt="Team working on a project" loading="lazy" />
                  <span className="g-zoom"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8" /><path d="M21 21l-4.3-4.3M11 8v6M8 11h6" /></svg></span>
                </a>
                <a className="gallery-item" href="https://images.unsplash.com/photo-1571260899304-425eee4c7efc?auto=format&fit=crop&w=1600&q=80" onClick={(e) => { e.preventDefault(); onOpen(5); }}>
                  <img src="https://images.unsplash.com/photo-1571260899304-425eee4c7efc?auto=format&fit=crop&w=800&q=80" alt="Graduates celebrating" loading="lazy" />
                  <span className="g-zoom"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8" /><path d="M21 21l-4.3-4.3M11 8v6M8 11h6" /></svg></span>
                </a>
              </div>
            </div>
          </section>
    <Lightbox
      items={GALLERY_ITEMS}
      index={openIndex}
      onClose={() => setOpenIndex(null)}
      onChange={setOpenIndex}
    />
    </>
  );
}

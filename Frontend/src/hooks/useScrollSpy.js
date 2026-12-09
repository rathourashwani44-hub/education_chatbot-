import { useEffect, useState } from 'react';

export default function useScrollSpy(ids, headerSelector = '.site-header') {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!sections.length) return undefined;
    let ticking = false;

    const update = () => {
      ticking = false;
      const header = document.querySelector(headerSelector);
      const probe = window.scrollY + (header ? header.offsetHeight : 0) + 40;
      let current = sections[0].id;
      sections.forEach((s) => {
        if (s.getBoundingClientRect().top + window.scrollY <= probe) current = s.id;
      });
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 2) {
        current = sections[sections.length - 1].id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [ids, headerSelector]);

  return active;
}

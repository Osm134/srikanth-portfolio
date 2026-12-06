import { useEffect, useState } from 'react';
import { profile } from '../data';

const links = [['work', 'Projects'], ['how', 'Process'], ['skills', 'Skills'], ['experience', 'Experience'], ['contact', 'Contact']];

export default function Nav() {
  const [active, setActive] = useState('');
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    links.forEach(([id]) => { const el = document.getElementById(id); el && io.observe(el); });
    return () => { window.removeEventListener('scroll', onScroll); io.disconnect(); };
  }, []);
  return (
    <header className={`nav w ${solid ? 'solid' : ''}`}>
      <a href="#top" className="brand">{profile.name}</a>
      <nav aria-label="Primary">
        {links.map(([id, label]) => (
          <a key={id} href={`#${id}`} className={active === id ? 'on' : ''}>{label}</a>
        ))}
      </nav>
    </header>
  );
}

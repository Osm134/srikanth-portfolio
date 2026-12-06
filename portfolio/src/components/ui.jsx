import { useEffect, useRef, useState } from 'react';
import { motion, animate, useInView, useScroll, useSpring } from 'framer-motion';

export function Reveal({ children, delay = 0, className, as = 'div' }) {
  const M = motion[as];
  return (
    <M className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.6, delay, ease: [0.2, 0.7, 0.2, 1] }}>
      {children}
    </M>
  );
}

export function CountUp({ to, decimals = 0, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 1.6, ease: 'easeOut', onUpdate: setV });
    return () => c.stop();
  }, [inView, to]);
  return <span ref={ref}>{v.toFixed(decimals)}{suffix}</span>;
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return <motion.div className="progress" style={{ scaleX }} />;
}

export function Media({ src, name, href }) {
  const [ok, setOk] = useState(true);
  let host = '';
  try { host = new URL(href).host; } catch { host = ''; }
  return ok
    ? <img src={src} alt={`${name} screenshot`} loading="lazy" onError={() => setOk(false)} />
    : (
      <div className="cover" role="img" aria-label={`${name} preview`}>
        <div className="bar"><i /><i /><i />{host && <span>{host}</span>}</div>
        <strong>{name}</strong>
      </div>
    );
}

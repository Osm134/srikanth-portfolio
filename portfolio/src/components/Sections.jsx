import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Reveal, CountUp, Media } from './ui';
import { profile, stats, summary, featured, more, steps, skills, aiTopics, tech, experience, education, achievements } from '../data';

const headline = 'Full Stack Developer | React.js & Node.js'.split(' ');

export function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 700], [0, -50]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  return (
    <section className="hero w" id="top" style={{ opacity }}>
      <div className="hero-text">
        <motion.p className="avail" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2, duration: 0.6 }}>
          <span className="pulse" />Seeking full-time opportunities in {profile.location}
        </motion.p>
        <motion.p className="contact-info" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.6 }}>
          {profile.phone} | {profile.email}
        </motion.p>
        <h1>
          {headline.map((word, i) => (
            <motion.span key={i} className="word" initial={{ opacity: 0, y: 28, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.3 + i * 0.06, duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}>{word}</motion.span>
          ))}
        </h1>
        <motion.p className="title-line" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.6 }}>
          {profile.title}
        </motion.p>
        <motion.p className="lede" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.6 }}>
          {summary}
        </motion.p>
        <motion.div className="actions" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.15, duration: 0.6 }}>
          <motion.a className="btn primary" href="#work" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>View my projects</motion.a>
          <motion.a className="btn" href={profile.resume} download whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>Download resume</motion.a>
        </motion.div>
      </div>
      <motion.div className="portrait" style={{ y }} initial={{ opacity: 0, scale: 0.96, rotate: -5 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ delay: 0.3, duration: 0.8, type: 'spring' }}>
        <img src={profile.photo} alt={`Portrait of ${profile.name}`} />
      </motion.div>
    </section>
  );
}

export function Marquee() {
  const items = [...tech, ...tech];
  return (
    <motion.div className="marquee" aria-hidden="true" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
      <div className="track">{items.map((t, i) => <span key={i}>{t}</span>)}</div>
    </motion.div>
  );
}

export function Stats() {
  return (
    <motion.section className="band stats" aria-label="Highlights" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
      <div className="w inner">
      {stats.map((s, i) => (
        <motion.div key={s.label} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 + i * 0.1, duration: 0.6 }}>
          <div className="num"><CountUp to={s.value} decimals={s.decimals} suffix={s.suffix} /></div>
          <div className="cap">{s.label}</div>
        </motion.div>
      ))}
      </div>
    </motion.section>
  );
}

function Stack({ p, i }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, i % 2 === 0 ? 2 : -2]);
  return (
    <motion.article ref={ref} className="stack-card" style={{ scale, rotate, top: `${88 + i * 18}px` }} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.8, delay: i * 0.15 }}>
      <motion.div className="media" whileHover={{ scale: 1.02 }} transition={{ duration: 0.3 }}><Media src={p.image} name={p.title} href={p.href} /></motion.div>
      <div className="body">
        <h3>{p.title}</h3>
        <p>{p.desc}</p>
        <div className="tags">{p.tags.map((t) => <motion.span key={t} initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 + p.tags.indexOf(t) * 0.05 }}>{t}</motion.span>)}</div>
        <p className="part"><strong>My part:</strong> {p.part}</p>
        <motion.a className="link" href={p.href} whileHover={{ x: 5 }} transition={{ duration: 0.2 }}>Open live project →</motion.a>
      </div>
    </motion.article>
  );
}

export function Work() {
  return (
    <section id="work" className="section w">
      <motion.h2 className="h2" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>Projects</motion.h2>
      <motion.p className="intro" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.1 }}>
        Production applications serving real users, with secure authentication, role-based access control, and automated deployment pipelines.
      </motion.p>
      <div className="stack">{featured.map((p, i) => <Stack key={p.title} p={p} i={i} />)}</div>
      <motion.h3 className="h3" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>Additional Projects</motion.h3>
      <div className="grid3">
        {more.map((p, i) => (
          <motion.article key={p.title} className="card" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.6, delay: i * 0.1 }} whileHover={{ y: -8, scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <motion.div className="media" whileHover={{ scale: 1.05 }} transition={{ duration: 0.3 }}><Media src={p.image} name={p.title} href={p.href} /></motion.div>
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
            <div className="tags">{p.tags.map((t) => <motion.span key={t} whileHover={{ scale: 1.1, backgroundColor: 'rgba(59,130,246,0.3)' }} transition={{ duration: 0.2 }}>{t}</motion.span>)}</div>
            <p className="part"><strong>My part:</strong> {p.part}</p>
            {p.href && <motion.a className="link" href={p.href} whileHover={{ x: 5 }} transition={{ duration: 0.2 }}>{p.link} →</motion.a>}
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export function Portal() {
  return (
    <section className="section w">
      <motion.h2 className="h2" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>One unified portal inside the HRMS</motion.h2>
      <motion.p className="intro" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.1 }}>
        The HRMS, OPS and the Invoice and CRM system work as one portal. I built the OPS and Invoice/CRM frontends inside the HRMS and connected them to the live backends with SSO token authentication. Employees are matched by email and employee ID, and an admin grants access with one click.
      </motion.p>
      <div className="portal">
        <motion.div className="node hub" initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }} whileHover={{ scale: 1.05 }}><strong>HRMS</strong><span>hrms.vjcoverseas.com, the sign-in hub</span></motion.div>
        <div className="links">
          <motion.div className="row" initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }}>
            <span className="wire">SSO token</span>
            <motion.div className="node" whileHover={{ scale: 1.03 }} transition={{ duration: 0.2 }}><strong>OPS portal</strong><span>ops.vjcoverseas.com</span></motion.div>
          </motion.div>
          <motion.div className="row" initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.3 }}>
            <span className="wire">SSO token and status sync</span>
            <motion.div className="node" whileHover={{ scale: 1.03 }} transition={{ duration: 0.2 }}><strong>Invoice and CRM</strong><span>invoice.vjcoverseas.com</span></motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function Process() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] });
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <section id="how" className="section w" ref={ref}>
      <motion.h2 className="h2" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>From the first API to production</motion.h2>
      <div className="process">
        <div className="rail"><motion.div className="fill" style={{ scaleX }} /></div>
        {steps.map(([t, d], i) => (
          <motion.div key={t} className="step" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.1 }} whileHover={{ y: -5, borderColor: 'var(--accent)' }}><strong>{t}</strong><span>{d}</span></motion.div>
        ))}
      </div>
      <motion.div className="chips" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.5 }}>
        {['Maintainable code', 'Secure APIs', 'Database design', 'Authentication and authorization', 'Integrating applications', 'Deploy and maintain'].map((c, i) => (
          <motion.span key={c} initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.6 + i * 0.08 }} whileHover={{ scale: 1.1, backgroundColor: 'rgba(59,130,246,0.2)' }}>{c}</motion.span>
        ))}
      </motion.div>
    </section>
  );
}

export function Skills() {
  return (
    <section id="skills" className="section w">
      <motion.h2 className="h2" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>Technical Skills</motion.h2>
      <motion.p className="intro" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.1 }}>
        Technologies and tools I use to build production-ready applications.
      </motion.p>
      <div className="skills-grid">
        {skills.map(([t, items], i) => (
          <motion.div key={t} className="skill-category" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.1 }} whileHover={{ y: -8 }}>
            <h3>{t}</h3>
            <div className="tags">{items.map((x) => <motion.span key={x} whileHover={{ scale: 1.15, backgroundColor: 'rgba(59,130,246,0.3)' }} transition={{ duration: 0.2 }}>{x}</motion.span>)}</div>
          </motion.div>
        ))}
      </div>
      <motion.div className="card plain ai" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.4 }} whileHover={{ y: -5 }}>
        <div><h3>AI & ML (Academic Focus)</h3><p>B.Tech in Computer Science with AI & ML specialization. Building AI-powered applications on top of full-stack systems.</p></div>
        <div className="tags">{aiTopics.map((x) => <motion.span key={x} whileHover={{ scale: 1.15, backgroundColor: 'rgba(59,130,246,0.3)' }} transition={{ duration: 0.2 }}>{x}</motion.span>)}</div>
      </motion.div>
    </section>
  );
}

export function Experience() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <section id="experience" className="section w two" ref={ref}>
      <div>
        <motion.h2 className="h3" initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>Professional Experience</motion.h2>
        <div className="timeline">
          <motion.i className="line" style={{ scaleY }} />
          <motion.div className="entry" initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }} whileHover={{ x: 5 }}>
            <span className="when">{experience.when}</span>
            <h3>{experience.role}</h3>
            <p className="org">{experience.org}</p>
            <div className="tech-tags">{experience.tech.map((t) => <span key={t} className="tech-tag">{t}</span>)}</div>
            <ul className="bullet-list">
              {experience.bullets.map((bullet, i) => (
                <li key={i}>{bullet}</li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
      <div>
        <motion.h2 className="h3" initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.3 }}>Education</motion.h2>
        <div className="timeline">
          <i className="line static" />
          {education.map((e, i) => (
            <motion.div key={e.title} className="entry" initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.4 + i * 0.15 }} whileHover={{ x: 5 }}>
              <span className="when">{e.when}</span>
              <h3>{e.title}</h3>
              <p className="org">{e.org}, {e.note}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Achievements() {
  return (
    <section className="section w">
      <motion.h2 className="h2" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>Additional Achievements</motion.h2>
      <div className="achievements-grid">
        {achievements.map((achievement, i) => (
          <motion.div key={i} className="achievement-card" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.1 }} whileHover={{ y: -5 }}>
            <div className="achievement-icon">🏆</div>
            <p>{achievement}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export function Contact() {
  const [status, setStatus] = useState('');
  const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT;
  async function submit(e) {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget));
    if (f.website) return; // honeypot
    if (endpoint) {
      try {
        const r = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(f) });
        setStatus(r.ok ? 'Message sent successfully. I\'ll get back to you soon.' : 'Unable to send. Please email me directly.');
        if (r.ok) e.currentTarget.reset();
      } catch { setStatus('Unable to send. Please email me directly.'); }
    } else {
      const body = `${f.message}\n\nFrom: ${f.name} (${f.email})`;
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent('Portfolio message from ' + f.name)}&body=${encodeURIComponent(body)}`;
      setStatus('Opening your email app.');
    }
  }
  return (
    <section id="contact" className="contact">
      <div className="w inner">
      <motion.div className="c-left" initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
        <h2>Let's discuss opportunities.</h2>
        <p>Seeking full-time Full-Stack Software Engineer positions. Based in {profile.location}. Let's talk about how I can contribute to your team.</p>
        <div className="contact-details">
          <p><strong>Phone:</strong> {profile.phone}</p>
          <p><strong>Email:</strong> {profile.email}</p>
          <p><strong>Location:</strong> {profile.location}</p>
        </div>
        <div className="actions">
          <motion.a className="btn light" href={`mailto:${profile.email}`} whileHover={{ scale: 1.05, y: -3 }} whileTap={{ scale: 0.95 }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style={{marginRight: 8}}><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
            Email me
          </motion.a>
          <motion.a className="btn ghost" href={profile.whatsapp} target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.05, y: -3 }} whileTap={{ scale: 0.95 }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style={{marginRight: 8}}><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            WhatsApp
          </motion.a>
          <motion.a className="btn ghost" href={profile.linkedin} whileHover={{ scale: 1.05, y: -3 }} whileTap={{ scale: 0.95 }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style={{marginRight: 8}}><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            LinkedIn
          </motion.a>
          <motion.a className="btn ghost" href={profile.github} whileHover={{ scale: 1.05, y: -3 }} whileTap={{ scale: 0.95 }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style={{marginRight: 8}}><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
            GitHub
          </motion.a>
          <motion.a className="btn ghost" href={profile.resume} download whileHover={{ scale: 1.05, y: -3 }} whileTap={{ scale: 0.95 }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style={{marginRight: 8}}><path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/></svg>
            Download resume
          </motion.a>
        </div>
      </motion.div>
      <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }}>
        <motion.form className="form" onSubmit={submit} whileHover={{ scale: 1.01 }} transition={{ duration: 0.3 }}>
          <h3>Send me a message</h3>
          <div className="pair">
            <label>Your name<input name="name" required autoComplete="name" /></label>
            <label>Your email<input name="email" type="email" required autoComplete="email" /></label>
          </div>
          <label>Message<textarea name="message" rows="4" required placeholder="Tell me about your project or opportunity" /></label>
          <input className="hp" name="website" tabIndex="-1" autoComplete="off" aria-hidden="true" />
          <motion.button className="btn primary" type="submit" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>Send message</motion.button>
          <p className="status" role="status">{status}</p>
        </motion.form>
      </motion.div>
      </div>
    </section>
  );
}

import { useEffect, useRef, useState } from 'react';
import {
  about, cases, casesIntro, codecademy, contactSubtitle, education, experience,
  nav, philosophy, profile, projects, projectsTitle, stack, type Card,
} from './content';
import { IconGitHub, IconLinkedIn, IconMail } from './Icons';

// Same sections, order and class names as the original index.html; only the styling is new.

const isExternal = (href: string) => /^https?:/.test(href);

function ProjectCard({ c }: { c: Card }) {
  return (
    <div className="project-card reveal">
      <div className="project-header">
        <h3>{c.title}</h3>
        <span className="project-impact">{c.meta}</span>
      </div>
      <p className="project-description">{c.body}</p>
      {c.points && (
        <ul className="project-details">
          {c.points.map((p) => <li key={p}>{p}</li>)}
        </ul>
      )}
      <div className="project-tags">
        {c.tags.map((t) => <span className="tag" key={t}>{t}</span>)}
      </div>
      {c.links?.map((l) => (
        <a
          key={l.href}
          href={l.href}
          className="btn btn-secondary btn-block"
          {...(isExternal(l.href) ? { target: '_blank', rel: 'noopener' } : {})}
        >
          {l.label}
        </a>
      ))}
    </div>
  );
}

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');
  const circle = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // navbar shadow + profile circle fade (fades between 400px and 1200px, as before)
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 100);
      if (circle.current) {
        const start = 400, end = 1200;
        const o = y <= start ? 0.92 : y >= end ? 0 : 0.92 * (1 - (y - start) / (end - start));
        circle.current.style.opacity = String(o);
        circle.current.style.visibility = o === 0 ? 'hidden' : 'visible';
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    // underline the nav link for the section in view
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    nav.forEach((n) => { const el = document.getElementById(n.id); if (el) io.observe(el); });

    // fade-in for cards below the fold (content stays visible if this never runs)
    const rio = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.remove('pending'); rio.unobserve(e.target); }
      }),
      { rootMargin: '0px 0px -6% 0px' },
    );
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.querySelectorAll('.reveal').forEach((el) => {
        if (el.getBoundingClientRect().top > window.innerHeight) { el.classList.add('pending'); rio.observe(el); }
      });
    }

    return () => { window.removeEventListener('scroll', onScroll); io.disconnect(); rio.disconnect(); };
  }, []);

  return (
    <>
      {/* Navigation */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container">
          <a className="nav-brand" href="#top">{profile.brand} | {profile.brandSub}</a>
          <div className="nav-links">
            {nav.map((n) => (
              <a key={n.id} href={`#${n.id}`} className={active === n.id ? 'active' : ''}>{n.label}</a>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="top">
        <div className="container">
          <div className="hero-content">
            <div className="hero-title-section">
              <div className="profile-circle" ref={circle}>
                <img src={profile.photo} alt="Gage P Gaubert Profile" />
              </div>
              <h1 className="hero-title">{profile.name}</h1>
            </div>
            <p className="hero-subtitle">{profile.subtitle}</p>
            <p className="hero-description">{profile.description}</p>
            <div className="hero-cta">
              <a href="#contact" className="btn btn-primary">Get In Touch</a>
              <a href="#projects" className="btn btn-secondary">View Projects</a>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="container">
          <h2 className="section-title">About</h2>
          <div className="about-content">
            {about.map((p) => <p className="about-text" key={p.slice(0, 24)}>{p}</p>)}
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="tech-stack">
        <div className="container">
          <h2 className="section-title">Tech Stack</h2>
          <div className="tech-categories">
            {stack.map((s) => (
              <div className="tech-category" key={s.group}>
                <h3>{s.group}</h3>
                <div className="tech-tags">
                  {s.items.map((t) => <span className="tech-tag" key={t}>{t}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="experience">
        <div className="container">
          <h2 className="section-title">Professional Experience</h2>
          <div className="timeline">
            {experience.map((j) => (
              <div className="timeline-item reveal" key={j.company}>
                <div className="timeline-marker" />
                <div className="timeline-content">
                  <div className="timeline-header">
                    <h3>{j.role}</h3>
                    <span className="company">{j.company}</span>
                    <span className="timeline-date">{j.dates}</span>
                  </div>
                  <ul className="timeline-details">
                    {j.points.map((p) => <li key={p}>{p}</li>)}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section id="case-studies" className="projects">
        <div className="container">
          <h2 className="section-title">Cases</h2>
          <p className="section-subtitle">{casesIntro}</p>
          <div className="projects-grid">
            {cases.map((c) => <ProjectCard c={c} key={c.title} />)}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects alt">
        <div className="container">
          <h2 className="section-title">{projectsTitle}</h2>
          <div className="projects-grid">
            {projects.map((c) => <ProjectCard c={c} key={c.title} />)}
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="philosophy">
        <div className="container">
          <h2 className="section-title">Approach &amp; Philosophy</h2>
          <div className="philosophy-grid">
            {philosophy.map((p) => (
              <div className="philosophy-card reveal" key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="education">
        <div className="container">
          <h2 className="section-title">Education &amp; Certifications</h2>
          <div className="education-grid">
            {education.map((e) => (
              <div className="education-card" key={e.title}>
                <h3>{e.title}</h3>
                <p className="institution">{e.where}</p>
                <p className="year">{e.when}</p>
              </div>
            ))}
          </div>
          <div className="codecademy-section">
            <h3 className="codecademy-title">Codecademy Certifications</h3>
            <div className="codecademy-grid">
              {codecademy.map((c) => (
                <div className="codecademy-card" key={c.title}>
                  <div className="course-type">{c.type}</div>
                  <h4>{c.title}</h4>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container">
          <h2 className="section-title">Get In Touch</h2>
          <p className="contact-subtitle">{contactSubtitle}</p>
          <div className="contact-info">
            <div className="contact-item">
              <div className="contact-icon"><IconMail /></div>
              <div>
                <h4>Email</h4>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon"><IconLinkedIn /></div>
              <div>
                <h4>LinkedIn</h4>
                <a href={profile.linkedin} target="_blank" rel="noopener">linkedin.com/in/gage-gaubert-data</a>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon"><IconGitHub /></div>
              <div>
                <h4>GitHub</h4>
                <a href={profile.github} target="_blank" rel="noopener">github.com/gg-dever</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>&copy; 2026 Gage P Gaubert.</p>
        </div>
      </footer>
    </>
  );
}

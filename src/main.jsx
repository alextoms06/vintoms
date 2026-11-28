import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { experience, expertise, profile, projects, qualifications, technicalCategories } from './data';
import './styles.css';

const navItems = [
  ['About', 'about'],
  ['Expertise', 'expertise'],
  ['Experience', 'experience'],
  ['Projects', 'projects'],
  ['Credentials', 'credentials'],
  ['Knowledge', 'knowledge'],
  ['Contact', 'contact'],
];

const Icon = ({ name, size = 20 }) => {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.6,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  };
  const paths = {
    arrow: <><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
    linkedin: <><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 11v5M8 8v.01M12 16v-5M12 13c0-2 5-2 5 1v2"/></>,
    phone: <><path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 3 5.18 2 2 0 0 1 5 3h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.62 2.63a2 2 0 0 1-.45 2.11L9 10.64a16 16 0 0 0 4.36 4.36l1.18-1.18a2 2 0 0 1 2.11-.45c.85.29 1.73.5 2.63.62A2 2 0 0 1 22 16.92Z"/></>,
  };
  return <svg {...common}>{paths[name]}</svg>;
};

function SectionLabel({ index, children }) {
  return <div className="section-label"><span>{index}</span><p>{children}</p></div>;
}

function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const close = () => setOpen(false);
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('resize', close);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('resize', close);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  return (
    <header className="header">
      <a className="brand" href="#top" aria-label="Vinu Thomas — back to top">
        <span className="brand-name">Vinu Thomas</span>
      </a>
      <button
        className={`menu-button ${open ? 'active' : ''}`}
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="main-nav"
        aria-label="Toggle navigation"
      >
        <span/><span/>
      </button>
      <nav id="main-nav" className={open ? 'open' : ''} aria-label="Primary navigation">
        {navItems.map(([label, id]) => (
          <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>
        ))}
      </nav>
      <a className="header-contact consultation-cta" href="#contact">Book a consultation <Icon name="arrow" size={16}/></a>
    </header>
  );
}

function Hero() {
  const handlePointerMove = (event) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 10;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 10;
    event.currentTarget.style.setProperty('--pointer-x', `${x}px`);
    event.currentTarget.style.setProperty('--pointer-y', `${y}px`);
    event.currentTarget.style.setProperty('--caption-x', `${x * -0.35}px`);
    event.currentTarget.style.setProperty('--caption-y', `${y * -0.35}px`);
    event.currentTarget.style.setProperty('--card-x', `${x * -0.55}px`);
    event.currentTarget.style.setProperty('--card-y', `${y * -0.55}px`);
  };
  const handlePointerLeave = (event) => {
    ['--pointer-x', '--pointer-y', '--caption-x', '--caption-y', '--card-x', '--card-y']
      .forEach(property => event.currentTarget.style.setProperty(property, '0px'));
  };

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero-grid" aria-hidden="true"/>
      <div className="hero-copy reveal">
        <p className="eyebrow"><span/> Oil &amp; Gas · Energy · Aviation Fuel Infrastructure</p>
        <h1 id="hero-title">Vinu Thomas</h1>
        <p className="hero-role">{profile.title}</p>
        <p className="hero-lede">Senior Engineering &amp; Operations Leader with more than three decades of international experience across instrumentation, process control, aviation fuel infrastructure and industrial automation.</p>
        <div className="hero-actions">
          <a className="button primary" href="#experience">Explore Experience <Icon name="arrow"/></a>
          <a className="text-link consultation-cta" href="#contact">Book a consultation</a>
        </div>
      </div>
      <div
        className="hero-visual reveal"
        aria-label="Professional portrait of Vinu Thomas"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        <div className="hud-ring hud-ring-one" aria-hidden="true"/>
        <div className="hud-ring hud-ring-two" aria-hidden="true"/>
        <div className="hud-ring hud-ring-three" aria-hidden="true"/>
        <div className="hud-ring hud-ring-four" aria-hidden="true"/>
        <div className="portrait-frame">
          <img src="/vinu.png" alt="Vinu Thomas, Control and Instrumentation Engineering Professional" />
        </div>
        <div className="portrait-caption">
          <span>Experience</span>
          <strong>{profile.experienceYears}<small> years</small></strong>
        </div>
        <div className="role-card">
          <span>Positioning</span>
          <strong>Engineering<br/>Leadership</strong>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <SectionLabel index="01">Profile</SectionLabel>
      <div className="about-grid">
        <div className="section-heading reveal">
          <p className="kicker">About</p>
          <h2 id="about-title">Engineering confidence.<br/>Across borders and sectors.</h2>
        </div>
        <div className="about-copy reveal">
          <p className="lead">A senior professional with more than 30 years’ experience in instrumentation, process control and automation across energy, industrial and aviation infrastructure.</p>
          <p>Vinu Thomas has progressed from application and instrumentation engineering through project management, consulting, principal engineering and senior operational leadership. His career spans India, the United Arab Emirates, Qatar, Bahrain and other international project environments.</p>
          <p>His experience combines technical design and commissioning with engineering governance, multidisciplinary coordination, contracts, project execution and corporate operational oversight.</p>
          <dl className="profile-facts">
            <div><dt>Industry</dt><dd>Oil &amp; Gas</dd></div>
            <div><dt>Specialisation</dt><dd>Instrumentation &amp; Control</dd></div>
            <div><dt>Leadership</dt><dd>Engineering &amp; Operations</dd></div>
          </dl>
        </div>
      </div>
    </section>
  );
}

function Expertise() {
  return (
    <section className="section expertise" id="expertise" aria-labelledby="expertise-title">
      <SectionLabel index="02">Capabilities</SectionLabel>
      <div className="section-heading reveal">
        <p className="kicker">Areas of expertise</p>
        <h2 id="expertise-title">Technical depth.<br/>Operational perspective.</h2>
      </div>
      <div className="expertise-grid">
        {expertise.map(([title, text], i) => (
          <article className="expertise-card reveal" key={title}>
            <span>{String(i + 1).padStart(2, '0')}</span>
            <h3>{title}</h3>
            <p>{text}</p>
            <Icon name="arrow"/>
          </article>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  const [openIndexes, setOpenIndexes] = useState(() => new Set([0]));
  const toggleExperience = (index) => {
    setOpenIndexes(current => {
      const next = new Set(current);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };
  return (
    <section className="section experience" id="experience" aria-labelledby="experience-title">
      <SectionLabel index="03">Career</SectionLabel>
      <div className="section-heading reveal">
        <p className="kicker">Professional experience</p>
        <h2 id="experience-title">A career built across<br/>engineering and operations.</h2>
      </div>
      <div className="timeline">
        {experience.map((item, i) => {
          const open = openIndexes.has(i);
          return (
            <article className={`timeline-item ${open ? 'open' : ''}`} key={`${item.period}-${item.role}`}>
              <time>{item.period}</time>
              <button
                className="timeline-toggle"
                type="button"
                aria-expanded={open}
                aria-controls={`experience-detail-${i}`}
                aria-label={`${open ? 'Collapse' : 'Expand'} details for ${item.role}`}
                onClick={() => toggleExperience(i)}
              >
                <span>
                  <strong>{item.role}</strong>
                  <small>{item.organization} · {item.location}</small>
                </span>
                <span className="disclosure-control">
                  <small>{open ? 'Hide details' : 'View details'}</small>
                  <span className="timeline-plus" aria-hidden="true"/>
                </span>
              </button>
              {open && (
                <div className="timeline-detail" id={`experience-detail-${i}`}>
                  <div className="timeline-detail-inner">
                    <p>{item.summary}</p>
                    <ul>{item.responsibilities.map(text => <li key={text}>{text}</li>)}</ul>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}

function Projects() {
  const [openProjects, setOpenProjects] = useState(() => new Set([0]));
  const toggleProject = (index) => {
    setOpenProjects(current => {
      const next = new Set(current);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };
  return (
    <section className="section projects" id="projects" aria-labelledby="projects-title">
      <SectionLabel index="04">Selected contributions</SectionLabel>
      <div className="projects-header reveal">
        <div className="section-heading">
          <p className="kicker">Major projects &amp; industry contributions</p>
          <h2 id="projects-title">International infrastructure.<br/>Engineering responsibility.</h2>
        </div>
        <p>Selected airport, pipeline, storage and industrial projects drawn from the professional CV.</p>
      </div>
      <div className="project-list">
        {projects.map((project, i) => {
          const open = openProjects.has(i);
          return (
            <article className={`project-row ${open ? 'open' : ''}`} key={project.name}>
              <button
                className="project-toggle"
                type="button"
                aria-expanded={open}
                aria-controls={`project-detail-${i}`}
                aria-label={`${open ? 'Collapse' : 'Expand'} details for ${project.name}`}
                onClick={() => toggleProject(i)}
              >
                <span className="project-number">{String(i + 1).padStart(2, '0')}</span>
                <span className="project-title">
                  <small>{project.location} · {project.period}</small>
                  <strong>{project.name}</strong>
                </span>
                <span className="disclosure-control">
                  <small>{open ? 'Hide details' : 'View details'}</small>
                  <span className="project-expand" aria-hidden="true"/>
                </span>
              </button>
              {open && (
                <div className="project-detail" id={`project-detail-${i}`}>
                  <div className="project-detail-inner">
                    <dl>
                      <div><dt>Client / Organization</dt><dd>{project.client}</dd></div>
                      <div><dt>Scope</dt><dd>{project.scope}</dd></div>
                      <div><dt>His responsibility</dt><dd>{project.responsibility}</dd></div>
                    </dl>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}

function Credentials() {
  return (
    <section className="section credentials" id="credentials" aria-labelledby="credentials-title">
      <SectionLabel index="05">Credentials</SectionLabel>
      <div className="credential-layout">
        <div className="section-heading reveal">
          <p className="kicker">Education &amp; professional credentials</p>
          <h2 id="credentials-title">Qualified for<br/>complex environments.</h2>
        </div>
        <div className="credential-list reveal">
          {qualifications.map(([badge, title, detail], i) => (
            <article key={title}>
              <span>{String(i + 1).padStart(2, '0')}</span>
              <div className="credential-badge">{badge}</div>
              <div><h3>{title}</h3><p>{detail}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Knowledge() {
  return (
    <section className="section knowledge" id="knowledge" aria-labelledby="knowledge-title">
      <SectionLabel index="06">Technical knowledge</SectionLabel>
      <div className="knowledge-header reveal">
        <div className="section-heading">
          <p className="kicker">Systems &amp; industry standards</p>
          <h2 id="knowledge-title">Platforms, protocols<br/>and functional safety.</h2>
        </div>
      </div>
      <div className="knowledge-grid">
        {technicalCategories.map(([title, detail], i) => (
          <article className="knowledge-card reveal" key={title}>
            <span>{String(i + 1).padStart(2, '0')}</span>
            <h3>{title}</h3>
            <p>{detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="contact-inner reveal">
        <SectionLabel index="07">Professional inquiry</SectionLabel>
        <p className="kicker">Contact</p>
        <h2 id="contact-title">Start a professional<br/><em>engineering conversation.</em></h2>
        <div className="contact-grid">
          <div className="contact-item">
            <Icon name="mail" size={22}/>
            <span><small>Professional email</small><strong>Request email confirmation</strong></span>
          </div>
          <div className="contact-item">
            <Icon name="phone" size={22}/>
            <span><small>Phone</small><strong>Available on request</strong></span>
          </div>
          <div className="contact-item">
            <Icon name="linkedin" size={22}/>
            <span><small>LinkedIn</small><strong>Profile to be added</strong></span>
          </div>
          <div className="contact-item">
            <span className="location-pin" aria-hidden="true"/>
            <span><small>Location</small><strong>{profile.location}</strong></span>
          </div>
        </div>
      </div>
      <footer>
        <a className="brand footer-brand" href="#top" aria-label="Vinu Thomas — back to top">
          <span className="brand-name">Vinu Thomas</span>
        </a>
        <p>Oil &amp; Gas · Energy · Aviation · Automation</p>
        <span className="copyright">© {new Date().getFullYear()} Vinu Thomas</span>
      </footer>
    </section>
  );
}

function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    const profileData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'ProfilePage',
          '@id': 'https://www.vinuthomas.com/#profile',
          url: 'https://www.vinuthomas.com/',
          name: 'Vinu Thomas Professional Profile',
          mainEntity: { '@id': 'https://www.vinuthomas.com/#person' },
        },
        {
          '@type': 'Person',
          '@id': 'https://www.vinuthomas.com/#person',
          name: 'Vinu Thomas',
          image: 'https://www.vinuthomas.com/vinu.png',
          jobTitle: 'Control & Instrumentation Engineering Professional',
          description: 'Senior engineering and operations leader with more than 30 years of experience in Oil & Gas, energy, aviation fuel infrastructure and industrial automation.',
          knowsAbout: ['Instrumentation and Control Engineering', 'Industrial Automation', 'PLC', 'SCADA', 'DCS', 'Safety Instrumented Systems', 'Fire and Gas Systems', 'Aviation Fuel Infrastructure'],
          address: { '@type': 'PostalAddress', addressLocality: 'Bangalore', addressCountry: 'IN' },
        },
      ],
    };
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(profileData);
    document.head.appendChild(script);
    return () => script.remove();
  }, []);

  return (
    <>
      <Header/>
      <main>
        <Hero/>
        <About/>
        <Expertise/>
        <Experience/>
        <Projects/>
        <Credentials/>
        <Knowledge/>
        <Contact/>
      </main>
    </>
  );
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);

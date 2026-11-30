import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { expertise, profile, qualifications, technicalCategories } from './data';
import './styles.css';

const navItems = [
  ['About', 'about'],
  ['Expertise', 'expertise'],
  ['Credentials', 'credentials'],
  ['Knowledge', 'knowledge'],
  ['Gallery', 'gallery'],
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
          <a className="button primary" href="#expertise">Explore Expertise <Icon name="arrow"/></a>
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

function Credentials() {
  return (
    <section className="section credentials" id="credentials" aria-labelledby="credentials-title">
      <SectionLabel index="03">Credentials</SectionLabel>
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
      <SectionLabel index="04">Technical knowledge</SectionLabel>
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

const galleryImages = [
  {
    src: '/ai_image2.jpg',
    alt: 'Industrial energy and process infrastructure',
  },
  {
    src: '/port-tanks.jpg',
    alt: 'Port storage tanks and terminal infrastructure',
  },
  {
    src: '/What-is-petrochemical-industry.jpg',
    alt: 'Petrochemical industry infrastructure and operations',
  },
];

function Gallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const interval = window.setInterval(() => {
      setActiveIndex(current => (current + 1) % galleryImages.length);
    }, 4000);

    return () => window.clearInterval(interval);
  }, [paused]);

  const showPrevious = () => {
    setActiveIndex(current => (current - 1 + galleryImages.length) % galleryImages.length);
  };

  const showNext = () => {
    setActiveIndex(current => (current + 1) % galleryImages.length);
  };

  return (
    <section
      className="section gallery"
      id="gallery"
      aria-labelledby="gallery-title"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <SectionLabel index="05">Industry gallery</SectionLabel>
      <div className="gallery-header reveal">
        <div className="section-heading">
          <p className="kicker">Infrastructure in focus</p>
          <h2 id="gallery-title">Engineering environments.</h2>
        </div>
      </div>
      <div className="gallery-frame reveal">
        {galleryImages.map((image, index) => (
          <figure
            className={index === activeIndex ? 'gallery-slide active' : 'gallery-slide'}
            key={image.src}
            aria-hidden={index !== activeIndex}
          >
            <img src={image.src} alt={image.alt} />
          </figure>
        ))}
        <button className="gallery-control previous" type="button" onClick={showPrevious} aria-label="Previous image">‹</button>
        <button className="gallery-control next" type="button" onClick={showNext} aria-label="Next image">›</button>
        <div className="gallery-dots" aria-label="Choose an image">
          {galleryImages.map((image, index) => (
            <button
              key={image.src}
              type="button"
              className={index === activeIndex ? 'active' : ''}
              onClick={() => setActiveIndex(index)}
              aria-label={`Show image ${index + 1}`}
              aria-current={index === activeIndex ? 'true' : undefined}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [submissionStatus, setSubmissionStatus] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmissionStatus('');

    try {
      const response = await fetch('https://formspree.io/f/xoedopvr', {
        method: 'POST',
        body: new FormData(event.currentTarget),
        headers: { Accept: 'application/json' },
      });

      if (response.ok) {
        event.currentTarget.reset();
        setSubmissionStatus('Thank you. Your message has been sent successfully.');
      } else {
        setSubmissionStatus('We could not send your message. Please try again or connect on LinkedIn.');
      }
    } catch {
      setSubmissionStatus('We could not send your message. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="contact-inner reveal">
        <SectionLabel index="06">Professional inquiry</SectionLabel>
        <p className="kicker">Contact</p>
        <h2 id="contact-title">Let’s connect.</h2>
        <p className="contact-intro">Have a project in mind? We’re here to help you execute it.</p>
        <div className="contact-form-layout">
          <div className="contact-form-copy">
            <h3>Get in touch</h3>
            <p>Fill in the form below and we’ll connect you with Vinu Thomas.</p>
            <a className="linkedin-link" href="https://www.linkedin.com/in/vintoms?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noreferrer">
              <Icon name="linkedin" size={20}/> Connect on LinkedIn
            </a>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-fields">
              <label>
                <span>First name</span>
                <input name="firstName" autoComplete="given-name" required />
              </label>
              <label>
                <span>Surname</span>
                <input name="surname" autoComplete="family-name" required />
              </label>
              <label>
                <span>Email</span>
                <input name="email" type="email" autoComplete="email" required />
              </label>
              <label>
                <span>Company</span>
                <input name="company" autoComplete="organization" />
              </label>
              <label>
                <span>Job title</span>
                <input name="jobTitle" autoComplete="organization-title" />
              </label>
              <label>
                <span>Query type</span>
                <select name="queryType" defaultValue="" required>
                  <option value="" disabled>Select a query type</option>
                  <option>Service requirement</option>
                  <option>Personal connection</option>
                  <option>Job related</option>
                  <option>Other</option>
                </select>
              </label>
              <label className="form-field-wide">
                <span>Query details</span>
                <textarea name="queryDetails" rows="5" required />
              </label>
            </div>
            <p className="form-consent">By submitting this form, you consent to sending your entered information so that we can respond to you at the earliest.</p>
            <button className="button primary form-submit" type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Sending...' : 'Submit'} <Icon name="arrow"/>
            </button>
            <p className="form-status" role="status" aria-live="polite">{submissionStatus}</p>
          </form>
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
          sameAs: ['https://www.linkedin.com/in/vintoms?utm_source=share_via&utm_content=profile&utm_medium=member_android'],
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
        <Credentials/>
        <Knowledge/>
        <Gallery/>
        <Contact/>
      </main>
    </>
  );
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);

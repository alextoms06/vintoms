import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { expertise, profile, qualifications, technicalCategories } from './data';
import './styles.css';

const navItems = [
  ['About', 'about'],
  ['Expertise', 'expertise'],
  ['Services', 'services'],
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
    <section className="section about matrix-surface" id="about" aria-labelledby="about-title">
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
        <h2 id="expertise-title">Fields of Expertise.<br/>Knowledge Domains.</h2>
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

export const engineeringServices = [
  {
    title: 'Instrumentation & Control Engineering',
    description: 'Engineering expertise in instrumentation selection, design, specification and system integration for industrial facilities. Support covers reliable measurement, process monitoring and control system implementation across complex engineering environments.',
  },
  {
    title: 'Process Control & Industrial Automation',
    description: 'Development and integration of automation solutions to improve process reliability, efficiency and operational performance. Expertise includes PLC, SCADA, DCS and RTU-based control systems for industrial applications.',
  },
  {
    title: 'Aviation Fuel Infrastructure',
    description: 'Engineering and technical support for airport fuel farms, aircraft fuelling systems and aviation fuel distribution infrastructure. Experience spans fuel storage, hydrant networks, pumping systems and associated control and monitoring facilities.',
  },
  {
    title: 'Pipeline & Terminal Automation',
    description: 'Instrumentation and automation solutions for fuel pipelines, storage terminals and distribution facilities. This includes terminal control systems, pipeline monitoring, leak detection interfaces and operational system integration.',
  },
  {
    title: 'Functional Safety & SIS',
    description: 'Technical expertise in Safety Instrumented Systems and functional safety practices for industrial applications. Support includes safety system engineering aligned with IEC 61508 and IEC 61511 principles.',
  },
  {
    title: 'Fire & Gas Detection Systems',
    description: 'Engineering support for Fire and Gas detection and protection systems in industrial and infrastructure facilities. Focus areas include system design, detector integration, monitoring and coordination with plant safety systems.',
  },
  {
    title: 'Engineering Project & Contract Management',
    description: 'Coordination of engineering projects, contractors and multidisciplinary teams from planning through execution. Emphasis is placed on technical compliance, project coordination, quality, safety and timely delivery.',
  },
  {
    title: 'Operations & Engineering Management',
    description: 'Leadership support for engineering and operational activities across complex industrial facilities. Focus areas include operational excellence, regulatory compliance, stakeholder coordination and continuous improvement.',
  },
  {
    title: 'Technical Consultancy & Engineering Advisory',
    description: 'Independent technical guidance for instrumentation, control, automation and industrial infrastructure projects. Support draws on more than 30 years of engineering experience across oil and gas, utilities and aviation fuel infrastructure.',
  },
];

function Services() {
  const [openService, setOpenService] = useState(-1);

  return (
    <section className="section services matrix-surface" id="services" aria-labelledby="services-title">
      <SectionLabel index="03">Engineering services</SectionLabel>
      <div className="services-header section-heading reveal">
        <p className="kicker">Services</p>
        <h2 id="services-title">Engineering Solutions.<br/>Services Offered.</h2>
      </div>
      <div className="services-list">
        {engineeringServices.map((service, index) => (
          <article className={`service-row ${openService === index ? 'open' : ''}`} key={service.title}>
            <button
              type="button"
              className="service-toggle"
              aria-expanded={openService === index}
              aria-controls={`service-preview-${index}`}
              onClick={() => setOpenService(current => current === index ? -1 : index)}
            >
              <span className="service-number">{String(index + 1).padStart(2, '0')}</span>
              <span>{service.title}</span>
              <span className="service-indicator" aria-hidden="true"/>
            </button>
            {openService === index && (
              <div className="service-preview" id={`service-preview-${index}`}>
                <a className="service-more" href={`/?page=services#service-${index + 1}`}>
                  Know more <Icon name="arrow" size={17}/>
                </a>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

function ServicesPage() {
  useEffect(() => {
    if (!window.location.hash) return undefined;
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(decodeURIComponent(window.location.hash.slice(1)))?.scrollIntoView();
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <div className="services-page">
      <header className="services-page-header">
        <a className="brand" href="/" aria-label="Vinu Thomas — home">
          <span className="brand-name">Vinu Thomas</span>
        </a>
        <a className="services-back-link" href="/#services">Back to portfolio</a>
      </header>
      <main>
        <section className="services-page-intro" aria-labelledby="all-services-title">
          <p className="kicker">Engineering services</p>
          <h1 id="all-services-title">Expertise for complex<br/>engineering environments.</h1>
          <p>Technical and operational support across instrumentation, automation, industrial infrastructure and aviation fuel systems.</p>
        </section>
        <div className="services-page-list">
          {engineeringServices.map((service, index) => (
            <article className="service-detail-page" id={`service-${index + 1}`} key={service.title}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <div>
                <h2>{service.title}</h2>
                <p>{service.description}</p>
              </div>
            </article>
          ))}
        </div>
      </main>
      <footer className="services-page-footer">
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
        <a href="/#contact">Get in touch</a>
      </footer>
    </div>
  );
}

function Credentials() {
  return (
    <section className="section credentials matrix-surface" id="credentials" aria-labelledby="credentials-title">
      <SectionLabel index="04">Credentials</SectionLabel>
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
    <section className="section knowledge matrix-surface" id="knowledge" aria-labelledby="knowledge-title">
      <SectionLabel index="05">Technical knowledge</SectionLabel>
      <div className="knowledge-header reveal">
        <div className="section-heading">
          <p className="kicker">Systems &amp; industry standards</p>
          <h2 id="knowledge-title">Platforms, protocols<br/>and functional safety.</h2>
        </div>
      </div>
      <div className="knowledge-grid">
        {technicalCategories.map(([title, detail], i) => (
          <details className="knowledge-card reveal" key={title}>
            <summary>
              <span>{String(i + 1).padStart(2, '0')}</span>
              <h3>{title}</h3>
              <span className="knowledge-indicator" aria-hidden="true"/>
            </summary>
            <ul className="knowledge-skills">
              {detail.split(',').map(skill => skill.trim()).filter(Boolean).map(skill => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </details>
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
      <SectionLabel index="06">Industry gallery</SectionLabel>
      <div className="gallery-header reveal">
        <div className="section-heading">
          <p className="kicker">Infrastructure in focus</p>
          <h2 id="gallery-title">Engineering environments.</h2>
        </div>
      </div>
      <div className="gallery-frame reveal">
        <div className="gallery-image-stage">
        {galleryImages.map((image, index) => (
          <figure
            className={index === activeIndex ? 'gallery-slide active' : 'gallery-slide'}
            key={image.src}
            aria-hidden={index !== activeIndex}
          >
            <img src={image.src} alt={image.alt} />
          </figure>
        ))}
        </div>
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
        <SectionLabel index="07">Professional inquiry</SectionLabel>
        <p className="kicker">Contact</p>
        <h2 id="contact-title">Let’s connect.</h2>
        <p className="contact-intro">Have a project in mind? We’re here to help you execute it.</p>
        <div className="contact-form-layout">
          <div className="contact-form-copy">
            <h3>Get in touch</h3>
            <p>Fill in the form below and we’ll connect you with Vinu Thomas.</p>
            <a className="contact-email" href={`mailto:${profile.email}`}>
              <Icon name="mail" size={20}/>{profile.email}
            </a>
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
                <span>Phone number</span>
                <input name="phoneNumber" type="tel" autoComplete="tel" required />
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
  const isServicesPage = window.location.pathname.replace(/\/+$/, '') === '/services'
    || new URLSearchParams(window.location.search).get('page') === 'services';

  useEffect(() => {
    if (isServicesPage) {
      document.title = 'Engineering Services | Vinu Thomas';
      document.querySelector('meta[name="description"]')?.setAttribute(
        'content',
        'Engineering and technical services across instrumentation and control, industrial automation, aviation fuel infrastructure, functional safety and operations.',
      );
      document.querySelector('link[rel="canonical"]')?.setAttribute('href', 'https://www.vinuthomas.com/services');
    }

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
          email: profile.email,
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
  }, [isServicesPage]);

  return (
    isServicesPage ? <ServicesPage/> : (
      <>
        <Header/>
        <main>
          <Hero/>
          <About/>
          <Expertise/>
          <Services/>
          <Credentials/>
          <Knowledge/>
          <Gallery/>
          <Contact/>
        </main>
      </>
    )
  );
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);

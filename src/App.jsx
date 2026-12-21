import { useEffect, useState } from 'react'
import {
  backendHighlights,
  certifications,
  currentEducation,
  education,
  experience,
  focusAreas,
  profile,
  projectFilters,
  projects,
  skillGroups,
  stats,
} from './data'

const iconPaths = {
  code: (
    <>
      <path d="m8 17-5-5 5-5" />
      <path d="m16 7 5 5-5 5" />
      <path d="m14 4-4 16" />
    </>
  ),
  database: (
    <>
      <ellipse cx="12" cy="5" rx="8" ry="3" />
      <path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5" />
      <path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" />
    </>
  ),
  cloud: <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />,
  mail: (
    <>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m2 7 10 6 10-6" />
    </>
  ),
  phone: (
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" />
  ),
  pin: (
    <>
      <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </>
  ),
  arrow: (
    <>
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </>
  ),
  external: (
    <>
      <path d="M15 3h6v6" />
      <path d="M10 14 21 3" />
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    </>
  ),
  download: (
    <>
      <path d="M12 3v12" />
      <path d="m7 10 5 5 5-5" />
      <path d="M4 21h16" />
    </>
  ),
  briefcase: (
    <>
      <rect x="2" y="7" width="20" height="14" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <path d="M2 13h20" />
    </>
  ),
  cap: (
    <>
      <path d="m2 9 10-5 10 5-10 5-10-5Z" />
      <path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5" />
      <path d="M22 9v6" />
    </>
  ),
  menu: (
    <>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </>
  ),
  close: (
    <>
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </>
  ),
  github: (
    <path d="M12 .5C5.37.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.2 11.39.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.74.08-.74 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 3.01-.4c1.02 0 2.05.14 3.01.4 2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.6-2.81 5.62-5.49 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58A12 12 0 0 0 24 12.5C24 5.87 18.63.5 12 .5Z" />
  ),
  linkedin: (
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05a3.74 3.74 0 0 1 3.37-1.85c3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.55V9h3.57v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
  ),
}

const filledIcons = new Set(['github', 'linkedin'])

function Icon({ name, size = 18, className = '' }) {
  const filled = filledIcons.has(name)
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke={filled ? 'none' : 'currentColor'}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {iconPaths[name]}
    </svg>
  )
}

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

function useReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal')
    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'))
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' },
    )
    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )
    document.querySelectorAll('section[id]').forEach((section) => observer.observe(section))

    return () => {
      window.removeEventListener('scroll', onScroll)
      observer.disconnect()
    }
  }, [])

  const goTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setOpen(false)
  }

  return (
    <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="container header-inner">
        <button className="brand" onClick={() => goTo('home')} aria-label="Back to top">
          <span className="brand-mark">{profile.initials}</span>
          <span className="brand-text">
            Nilesh<span>.dev</span>
          </span>
        </button>

        <nav className={`nav ${open ? 'open' : ''}`} aria-label="Main navigation">
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`nav-link ${active === item.id ? 'active' : ''}`}
              onClick={() => goTo(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <a className="header-cta" href={`mailto:${profile.email}`}>
          <Icon name="mail" size={16} />
          <span>Let&apos;s talk</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          <Icon name={open ? 'close' : 'menu'} size={22} />
        </button>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-glow hero-glow-one" />
      <div className="hero-glow hero-glow-two" />
      <div className="container hero-inner">
        <div className="hero-copy">
          <div className="availability reveal">
            <span className="pulse-dot" />
            {profile.availability}
          </div>
          <p className="hero-eyebrow reveal">Hi, I&apos;m</p>
          <h1 className="hero-name reveal">
            Nilesh Kumar <span className="gradient-text">Gautam</span>
          </h1>
          <h2 className="hero-role reveal">
            <span className="typing-line" />
            {profile.role}
          </h2>
          <p className="hero-desc reveal">{profile.summary}</p>
          <p className="hero-desc hero-desc-sub reveal">{profile.summarySecondary}</p>
          <div className="hero-actions reveal">
            <button className="btn btn-primary" onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>
              View my work <Icon name="arrow" size={17} />
            </button>
            <a className="btn btn-ghost" href={profile.resume} target="_blank" rel="noreferrer">
              <Icon name="download" size={17} /> Resume
            </a>
          </div>
          <div className="hero-socials reveal">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <Icon name="github" size={18} />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <Icon name="linkedin" size={18} />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Email">
              <Icon name="mail" size={18} />
            </a>
            <a href={`tel:${profile.phone.replace(/\s/g, '')}`} aria-label="Phone">
              <Icon name="phone" size={18} />
            </a>
            <span className="social-divider" />
            <a href={`mailto:${profile.email}`} className="hero-email">
              {profile.email}
            </a>
          </div>
        </div>

        <div className="hero-visual reveal">
          <div className="visual-halo" />
          <div className="code-window">
            <div className="window-bar">
              <span className="dot red" />
              <span className="dot yellow" />
              <span className="dot green" />
              <span className="window-title">developer.js</span>
            </div>
            <pre className="code-body">
              <code>
                <span className="c-purple">const</span> developer = <span className="c-yellow">{'{'}</span>{'\n'}
                {'  '}name: <span className="c-green">&apos;Nilesh Kumar Gautam&apos;</span>,{'\n'}
                {'  '}role: <span className="c-green">&apos;Backend Engineer&apos;</span>,{'\n'}
                {'  '}experience: <span className="c-orange">&apos;7+ years&apos;</span>,{'\n'}
                {'  '}stack: [<span className="c-green">&apos;Node.js&apos;</span>, <span className="c-green">&apos;Laravel&apos;</span>,{'\n'}
                {'    '}<span className="c-green">&apos;MySQL&apos;</span>, <span className="c-green">&apos;WebSockets&apos;</span>, <span className="c-green">&apos;Stripe&apos;</span>],{'\n'}
                {'  '}status: <span className="c-green">&apos;scaling systems&apos;</span>{'\n'}
                <span className="c-yellow">{'};'}</span>
              </code>
            </pre>
          </div>
          <div className="float-card float-card-top">
            <span className="float-icon cyan"><Icon name="briefcase" size={17} /></span>
            <div>
              <strong>7+ Years</strong>
              <small>of experience</small>
            </div>
          </div>
          <div className="float-card float-card-bottom">
            <span className="float-icon purple"><Icon name="code" size={17} /></span>
            <div>
              <strong>10+ Projects</strong>
              <small>delivered</small>
            </div>
          </div>
        </div>
      </div>

      <div className="container stats-strip reveal">
        {stats.map((stat) => (
          <div className="stat" key={stat.label}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading reveal">
      <span className="section-eyebrow">{eyebrow}</span>
      <h2 className="section-title">{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  )
}

function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="01 / About me"
          title="Building software that scales."
          description="Backend engineer focused on scalable architecture, secure APIs, and high-performance systems."
        />
        <div className="about-grid">
          <div className="about-copy reveal">
            <p>{profile.summary}</p>
            <p>{profile.summarySecondary}</p>
            <p className="about-philosophy">{profile.philosophy}</p>
            <div className="about-info">
              <div className="info-item">
                <Icon name="pin" size={18} />
                <div><small>Location</small><span>{profile.location}</span></div>
              </div>
              <div className="info-item">
                <Icon name="mail" size={18} />
                <div><small>Email</small><span>{profile.email}</span></div>
              </div>
              <div className="info-item">
                <Icon name="phone" size={18} />
                <div><small>Phone</small><span>{profile.phone}</span></div>
              </div>
            </div>
          </div>
          <div className="about-panel reveal">
            <div className="panel-header">
              <span className="panel-dot" />
              <span>💡 What I bring</span>
            </div>
            <ul className="about-list">
              {backendHighlights.map((item, index) => (
                <li key={item.label}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <div><strong>{item.label}:</strong> {item.text}</div>
                </li>
              ))}
            </ul>
            <div className="focus-block">
              <span className="focus-label">🚀 What I&apos;m sharpening now</span>
              <div className="focus-tags">
                {focusAreas.map((area) => (
                  <span key={area}>{area}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section id="skills" className="section section-alt">
      <div className="container">
        <SectionHeading
          eyebrow="02 / Tech stack"
          title="Tools I work with."
          description="A versatile stack spanning backend systems, modern frontends and cloud infrastructure."
        />
        <div className="skills-grid">
          {skillGroups.map((group) => (
            <article className={`skill-card accent-${group.accent} reveal`} key={group.title}>
              <div className="skill-card-head">
                <span className="skill-icon"><Icon name={group.icon} size={21} /></span>
                <h3>{group.title}</h3>
              </div>
              <div className="skill-tags">
                {group.skills.map((skill) => (
                  <span className="skill-tag" key={skill}>{skill}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="03 / Career"
          title="Where I've worked."
          description="A journey from CMS/CRM platforms to enterprise-scale, cloud-native applications."
        />
        <div className="timeline">
          {experience.map((job) => (
            <article className="timeline-item reveal" key={`${job.company}-${job.period}`}>
              <div className="timeline-marker"><span /></div>
              <div className="timeline-card">
                <div className="timeline-top">
                  <div>
                    <h3>{job.role}</h3>
                    <p className="company">{job.company}</p>
                  </div>
                  <span className="period">{job.period}</span>
                </div>
                <span className="location-tag"><Icon name="pin" size={13} /> {job.location}</span>
                <ul className="bullet-list">
                  {job.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Projects() {
  const [filter, setFilter] = useState('all')
  const visible = filter === 'all' ? projects : projects.filter((project) => project.group === filter)

  return (
    <section id="projects" className="section section-alt">
      <div className="container">
        <SectionHeading
          eyebrow="04 / Selected work"
          title="Things I've built."
          description="Enterprise platforms, APIs and automation systems built across Node.js, PHP and Laravel stacks."
        />
        <div className="filters reveal" role="tablist" aria-label="Filter projects">
          {projectFilters.map((item) => (
            <button
              key={item.id}
              role="tab"
              aria-selected={filter === item.id}
              className={`filter-btn ${filter === item.id ? 'active' : ''}`}
              onClick={() => setFilter(item.id)}
            >
              {item.label}
              <span className="filter-count">
                {item.id === 'all' ? projects.length : projects.filter((p) => p.group === item.id).length}
              </span>
            </button>
          ))}
        </div>
        <div className="projects-grid">
          {visible.map((project, index) => (
            <article className="project-card reveal is-visible" key={project.title} style={{ '--delay': `${index * 45}ms` }}>
              <div className="project-top">
                <span className="project-index">{String(index + 1).padStart(2, '0')}</span>
                <span className="project-role">{project.role}</span>
              </div>
              <h3>{project.title}</h3>
              <p className="project-period">{project.period}</p>
              <ul className="project-highlights">
                {project.highlights.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <div className="project-tech">
                {project.tech.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <SectionHeading eyebrow="05 / Learning" title="Education & certifications." />
        <div className="edu-grid">
          <article className="edu-card reveal">
            <span className="edu-icon purple"><Icon name="cap" size={23} /></span>
            <div className="edu-body">
              <span className="edu-period">{currentEducation.period}</span>
              <h3>{currentEducation.degree}</h3>
              <p className="edu-school">{currentEducation.school}</p>
              <p className="edu-desc">{currentEducation.description}</p>
            </div>
            <span className="edu-status">{currentEducation.status}</span>
          </article>
          <article className="edu-card reveal">
            <span className="edu-icon"><Icon name="cap" size={23} /></span>
            <div className="edu-body">
              <span className="edu-period">{education.period}</span>
              <h3>{education.degree}</h3>
              <p className="edu-school">{education.school}</p>
              <p className="edu-desc">{education.description}</p>
            </div>
            <span className="edu-score">{education.score}</span>
          </article>
          {certifications.map((cert) => (
            <article className="edu-card reveal" key={cert.title}>
              <span className="edu-icon purple"><Icon name="code" size={23} /></span>
              <div className="edu-body">
                <span className="edu-period">{cert.issuer} · {cert.period}</span>
                <h3>{cert.title}</h3>
                <p className="edu-desc">{cert.description}</p>
                {cert.url && (
                  <a className="cert-link" href={cert.url} target="_blank" rel="noreferrer">
                    <Icon name="external" size={14} /> Verify certificate
                  </a>
                )}
              </div>
              {cert.image && (
                <a className="cert-thumb-link" href={cert.url} target="_blank" rel="noreferrer" aria-label={`View ${cert.title} certificate`}>
                  <img className="cert-thumb" src={cert.image} alt={`${cert.title} certificate`} />
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="section section-alt">
      <div className="container">
        <div className="contact-card reveal">
          <div className="contact-glow" />
          <span className="section-eyebrow">06 / Get in touch</span>
          <h2 className="contact-title">Let&apos;s build something <span className="gradient-text">great</span> together.</h2>
          <p className="contact-copy">
            {profile.contactPrompt}
          </p>
          <div className="contact-actions">
            <a className="btn btn-primary" href={`mailto:${profile.email}`}>
              <Icon name="mail" size={17} /> Say hello
            </a>
            <a className="btn btn-ghost" href={profile.linkedin} target="_blank" rel="noreferrer">
              <Icon name="linkedin" size={17} /> LinkedIn
            </a>
            <a className="btn btn-ghost" href={profile.github} target="_blank" rel="noreferrer">
              <Icon name="github" size={17} /> GitHub
            </a>
          </div>
          <div className="contact-links">
            <a href={profile.github} target="_blank" rel="noreferrer"><Icon name="github" size={15} /> GitHub</a>
            <a href={`mailto:${profile.email}`}><Icon name="mail" size={15} /> {profile.email}</a>
            <a href={`tel:${profile.phone.replace(/\s/g, '')}`}><Icon name="phone" size={15} /> {profile.phone}</a>
            <span><Icon name="pin" size={15} /> {profile.location}</span>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>© {new Date().getFullYear()} {profile.name}. All rights reserved.</span>
        <div className="footer-links">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Icon name="github" size={17} /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Icon name="linkedin" size={17} /></a>
          <a href={`mailto:${profile.email}`} aria-label="Email"><Icon name="mail" size={17} /></a>
          <a href={profile.resume} target="_blank" rel="noreferrer" aria-label="Resume"><Icon name="download" size={17} /></a>
        </div>
        <span>Built with React + Vite</span>
      </div>
    </footer>
  )
}

export default function App() {
  useReveal()

  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

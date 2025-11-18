import { useEffect } from 'react'
import './App.css'

const SCROLL_RANGE = 220

function App() {
  useEffect(() => {
    let frameId

    const setProgress = () => {
      const progress = Math.min(Math.max(window.scrollY / SCROLL_RANGE, 0), 1)
      document.documentElement.style.setProperty(
        '--nav-progress',
        progress.toString()
      )
      frameId = undefined
    }

    const handleScroll = () => {
      if (frameId) return
      frameId = window.requestAnimationFrame(setProgress)
    }

    setProgress()
    window.addEventListener('scroll', handleScroll)
    window.addEventListener('resize', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
      if (frameId) {
        window.cancelAnimationFrame(frameId)
      }
    }
  }, [])

  return (
    <div className="app">
      <header className="app-header">
        <nav className="nav">
          <div className="nav__brand">
            Tim Snee
            <span className="nav__tagline">Software Engineer</span>
          </div>
          <ul className="nav__links">
            <li>
              <a href="#home">Home</a>
            </li>
            <li>
              <a href="#about">About</a>
            </li>
            <li>
              <a href="#experience">Experience</a>
            </li>
            <li>
              <a href="#skills">Skills</a>
            </li>
            <li>
              <a href="#projects">Projects</a>
            </li>
            <li>
              <a href="#mini-apps">Mini apps</a>
            </li>
            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>
        </nav>
      </header>

      <main className="app-main">
        <section id="home" className="hero">
          <div className="hero__content">
            <p className="hero__eyebrow">Software Engineer</p>
            <h1 className="hero__title">
              Hi, I&apos;m <span className="hero__highlight">Tim</span>.
            </h1>
            <p className="hero__subtitle">
              I build well-crafted web experiences, focus on developer experience,
              and enjoy turning complex problems into simple, maintainable solutions.
            </p>
            <div className="hero__actions">
              <a href="#projects" className="btn btn--primary">
                View projects
              </a>
              <a href="#contact" className="btn btn--ghost">
                Get in touch
              </a>
            </div>
          </div>
        </section>

        <section id="about" className="section">
          <div className="section__header">
            <h2>About</h2>
            <p className="section__subtitle">
              A quick snapshot of who I am as a developer.
            </p>
          </div>
          <div className="about-grid">
            <p>
              I&apos;m a software developer with a Bachelor of Computer Science from RMIT
              (2020), currently working as an Analyst Engineer at NAB. I enjoy building
              products end-to-end: from clean, accessible UIs to well-structured,
              observable backends. Outside of work I run a privacy-first home lab on an
              Intel NUC (Ubuntu Server, Docker Compose, nginx reverse proxy) where I
              self-host HomeAssistant and a constellation of open-source media and
              automation services. I care deeply about code quality, DX, and shipping
              features that actually solve user problems in complex, real-world systems.
            </p>
            <ul className="pill-list">
              <li>Modern JavaScript & TypeScript</li>
              <li>React & front-end architecture</li>
              <li>API design & integration</li>
              <li>Testing & reliability</li>
              <li>Developer tooling & automation</li>
              <li>Secure data exchange & networking</li>
              <li>Home lab & self-hosting</li>
            </ul>
          </div>
        </section>

        <section id="experience" className="section section--alt">
          <div className="section__header">
            <h2>Experience</h2>
            <p className="section__subtitle">
              Roles that shaped how I think about building software.
            </p>
          </div>
          <div className="timeline">
            <article className="timeline-item">
              <header className="timeline-item__header">
                <div>
                  <h3>Analyst Engineer</h3>
                  <p className="timeline-item__meta">NAB · 2021 – Present</p>
                </div>
                <span className="timeline-item__location">Melbourne</span>
              </header>
              <ul className="timeline-item__body">
                <li>
                  Work across a suite of Java (JDK 8 → JDK 21) services that integrate
                  with IBM MQ to ingest and process market rates from multiple providers.
                </li>
                <li>
                  Maintain and enhance .NET Framework Web API services and a web
                  application that allow business users to validate and publish rates for
                  downstream banking systems.
                </li>
                <li>
                  Implement and support secure transmission of data using keys, firewall
                  rules and network configuration, ensuring reliable and compliant
                  connectivity to external rate sources.
                </li>
                <li>
                  Contribute to on-premise migration work, recovering and documenting
                  critical knowledge about legacy components so it&apos;s durable and
                  discoverable for the wider team.
                </li>
                <li>
                  Build and maintain Azure DevOps pipelines (including template-driven
                  definitions) to keep legacy workloads deployable while modernizing and
                  migrating infrastructure.
                </li>
                <li>
                  Serve on the on-call support roster, implementing urgent changes,
                  troubleshooting overnight incidents under pressure, calming stressed
                  stakeholders, and escalating only when absolutely necessary.
                </li>
              </ul>
            </article>

            <article className="timeline-item">
              <header className="timeline-item__header">
                <div>
                  <h3>Bachelor of Computer Science</h3>
                  <p className="timeline-item__meta">RMIT University · Graduated 2020</p>
                </div>
                <span className="timeline-item__location">Melbourne</span>
              </header>
              <ul className="timeline-item__body">
                <li>
                  Built a strong foundation in computer science fundamentals and software
                  engineering practices that I apply to production systems at NAB.
                </li>
                <li>
                  Capstone: Designed a full-stack car-rental platform (React + Flask +
                  Postgres) with Auth0 auth, GCP-hosted services, Google Maps APIs for
                  car tracking, and admin tooling for fleet management.
                </li>
              </ul>
            </article>
          </div>
        </section>

        <section id="skills" className="section">
          <div className="section__header">
            <h2>Skills</h2>
            <p className="section__subtitle">
              The toolset I reach for when building, operating, and supporting systems.
            </p>
          </div>
          <div className="skills-grid">
            <article className="skill-card">
              <h3>Languages & Platforms</h3>
              <p>Java (JDK 8–21), .NET Framework, TypeScript, JavaScript, React</p>
            </article>
            <article className="skill-card">
              <h3>Messaging & Data</h3>
              <p>IBM MQ managers, secure rate ingestion pipelines, validation workflows</p>
            </article>
            <article className="skill-card">
              <h3>Security & Networking</h3>
              <p>Key-based exchanges, TLS, firewall rules, on-prem configuration</p>
            </article>
            <article className="skill-card">
              <h3>DevOps & Delivery</h3>
              <p>
                Azure DevOps pipelines, reusable templates, Docker Compose, nginx, and
                legacy/cloud migrations
              </p>
            </article>
            <article className="skill-card">
              <h3>Operations & Support</h3>
              <p>On-call response, incident triage, stakeholder comms, knowledge capture</p>
            </article>
          </div>
        </section>

        <section id="projects" className="section">
          <div className="section__header">
            <h2>Projects</h2>
            <p className="section__subtitle">
              Selected work that showcases my approach to building software.
            </p>
          </div>
          <div className="card-grid">
            <article className="card">
              <h3>Fleetline Rentals (Capstone)</h3>
              <p className="card__description">
                University capstone: a car-rental web app with an admin portal for
                managing vehicles, Auth0 authentication, and real-time car tracking.
              </p>
              <p className="card__tags">
                React · Python Flask · Postgres · Auth0 · Google Maps/GCP
              </p>
            </article>
            <article className="card">
              <h3>Home Lab Platform</h3>
              <p className="card__description">
                Personal infrastructure lab running on an Intel NUC with Ubuntu Server,
                nginx reverse proxy, Docker Containers, HomeAssistant, and open-source media
                services—all networked securely for automation experiments and private
                streaming of media.
              </p>
              <p className="card__tags">Linux · Docker · Nginx · HomeAssistant</p>
            </article>
          </div>
        </section>

        <section id="mini-apps" className="section section--alt">
          <div className="section__header">
            <h2>Mini apps</h2>
            <p className="section__subtitle">
              A playground for small interactive experiments and example applications.
            </p>
          </div>
          <div className="mini-apps-placeholder">
            <p>
              This space is reserved for interactive mini-apps you&apos;ll build later
              (think small tools, UI experiments, visualizations, or coding challenges).
            </p>
            <p className="mini-apps-placeholder__hint">
              When you&apos;re ready, you can turn each mini-app into its own card with a
              live demo and a short write-up of what it demonstrates.
            </p>
          </div>
        </section>

        <section id="contact" className="section">
          <div className="section__header">
            <h2>Contact</h2>
            <p className="section__subtitle">
              Ready to collaborate, chat about an idea, or just say hi.
            </p>
          </div>
          <div className="contact">
            <p>Drop me a note and I&apos;ll get back to you quickly.</p>
            <div className="contact__links">
              <a href="mailto:timmsnee@gmail.com" className="btn btn--primary">
                Email me
              </a>
              <a
                href="https://www.linkedin.com/in/timothy-snee"
                target="_blank"
                rel="noreferrer"
                className="btn btn--ghost"
              >
                LinkedIn
              </a>
              <a
                href="https://github.com/timsnee"
                target="_blank"
                rel="noreferrer"
                className="btn btn--ghost"
              >
                GitHub
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="app-footer">
        <p>© {new Date().getFullYear()} Tim Snee. Built with React.</p>
      </footer>
    </div>
  )
}

export default App

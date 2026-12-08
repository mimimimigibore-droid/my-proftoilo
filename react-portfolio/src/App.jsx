import { useEffect, useState } from 'react'
import './App.css'

const projects = [
  {
    name: 'MTU SIMS',
    category: 'STUDENT INFORMATION',
    description: 'A student information management system concept for organizing academic information and services.',
    role: 'Full-Stack Developer',
    technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    highlight: 'Centralized student information',
    visual: 'sims',
    visualTitle: 'STUDENT HUB',
    visualDetail: 'INFORMATION · SERVICES',
    liveUrl: 'https://mimimimigibore-droid.github.io/Mtu-sims/',
    repoUrl: 'https://github.com/mimimimigibore-droid/Mtu-sims',
  },
  {
    name: 'MTU online voting system',
    category: 'ONLINE VOTING',
    description: 'An online voting system project designed to make campus voting easier to access.',
    role: 'Full-Stack Developer',
    technologies: ['HTML', 'CSS', 'TypeScript', 'React'],
    highlight: 'Secure, accessible voting flow',
    visual: 'voting',
    visualTitle: 'YOUR VOTE',
    visualDetail: 'CAMPUS VOTING ONLINE',
    liveUrl: 'https://mimimimigibore-droid.github.io/MTU-Online-Student-President-Voting-System/',
    repoUrl: 'https://github.com/mimimimigibore-droid/MTU-Online-Student-President-Voting-System',
  },
  {
    name: 'Freelancer Marketplace',
    category: 'FREELANCER MARKETPLACE',
    description: 'A web platform for connecting freelancers with clients, posting jobs, and collaborating online.',
    role: 'Frontend Developer',
    technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    highlight: 'Connects talent with opportunities',
    visual: 'shop',
    visualTitle: 'FIND TALENT',
    visualDetail: 'POST · HIRE · COLLABORATE',
    liveUrl: 'https://mimimimigibore-droid.github.io/Freelancer-Marketplace-Platform/',
    repoUrl: 'https://github.com/mimimimigibore-droid/Freelancer-Marketplace-Platform',
  },
  {
    name: 'Browser Games Collection',
    category: 'GAMES / JAVASCRIPT',
    description: 'A collection of classic browser games including Snake, Tic-Tac-Toe, Memory, and Whack-a-Mole.',
    role: 'JavaScript Developer',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    highlight: 'Multiple interactive game experiences',
    visual: 'bus',
    visualTitle: 'PLAY · THINK · WIN',
    visualDetail: 'SNAKE · TIC-TAC-TOE · MEMORY',
    liveUrl: 'https://mimimimigibore-droid.github.io/Game-/',
    repoUrl: 'https://github.com/mimimimigibore-droid/Game-',
  },
  {
    name: 'Ethiopian Job Search Platform',
    category: 'JOBS / EMPLOYMENT',
    description: 'A web platform designed to connect Ethiopian job seekers with employers and available opportunities.',
    role: 'Full-Stack Developer',
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB'],
    highlight: 'Reduces barriers to job discovery',
    visual: 'crop',
    visualTitle: 'FIND A JOB',
    visualDetail: 'EMPLOYERS · SEEKERS · OPPORTUNITIES',
    repoUrl: 'https://github.com/mimimimigibore-droid/Ethiopian-job-search-platform',
  },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [formStatus, setFormStatus] = useState('')
  const year = new Date().getFullYear()

  useEffect(() => {
    const revealElements = document.querySelectorAll('.reveal')
    if (!('IntersectionObserver' in window)) {
      revealElements.forEach((element) => element.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12 })

    revealElements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        document.querySelector('.menu-toggle')?.focus()
      }
    }
    const closeAtDesktop = () => {
      if (window.innerWidth > 850) setMenuOpen(false)
    }
    const closeOutsideMenu = (event) => {
      if (menuOpen && !event.target.closest('.site-header')) setMenuOpen(false)
    }
    document.addEventListener('keydown', closeOnEscape)
    document.addEventListener('pointerdown', closeOutsideMenu)
    window.addEventListener('resize', closeAtDesktop)
    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      document.removeEventListener('pointerdown', closeOutsideMenu)
      window.removeEventListener('resize', closeAtDesktop)
    }
  }, [menuOpen])

  useEffect(() => {
    if (!menuOpen || window.innerWidth > 850) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = formData.get('name')
    const email = formData.get('email')
    const message = formData.get('message')
    const subject = `Portfolio message from ${name}`
    const body = `${message}\n\nFrom: ${name} (${email})`
    setFormStatus('Your email app is opening with the message prepared.')
    window.setTimeout(() => {
      window.location.href = `mailto:mimgibore@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    }, 700)
    event.currentTarget.reset()
  }

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Asinakech, home">
          <span aria-hidden="true">AG</span>
        </a>
        <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="site-nav" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setMenuOpen((open) => !open)}>
          <span></span><span></span>
        </button>
        <nav className={`site-nav${menuOpen ? ' is-open' : ''}`} id="site-nav" aria-label="Main navigation">
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Let's talk <span aria-hidden="true">↗</span></a>
        </nav>
      </header>

      <main id="main">
        <section className="hero section-shell" id="home" aria-labelledby="hero-title">
          <div className="hero-copy reveal">
            <p className="eyebrow"><span className="status-dot"></span> Portfolio <span className="eyebrow-divider">/</span> {year}</p>
            <h1 id="hero-title">Hello, I'm<br /><span>Asinakech</span><span className="hero-period">.</span></h1>
            <p className="hero-role">Full-Stack Developer &amp; AI/ML Enthusiast</p>
            <p className="hero-lede">Fourth-year Software Engineering student at Mizan-Tepi University, building responsive web applications and exploring practical, real-world artificial intelligence solutions.</p>
            <div className="hero-tags" aria-label="Professional focus areas">
              <span>Full-Stack</span>
              <span>React</span>
              <span>AI / ML</span>
            </div>
            <div className="hero-actions">
              <a className="button button-dark" href="#projects">Explore my work <span aria-hidden="true">↘</span></a>
              <a className="text-link" href="#contact">Contact me <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <div className="hero-art reveal" aria-label="Colorful abstract artwork">
            <div className="art-grid"></div>
            <div className="art-sun"></div>
            <div className="art-disc"></div>
            <div className="art-letter" aria-hidden="true">A</div>
            <div className="art-scribble" aria-hidden="true">✳</div>
            <p className="art-caption">A work in progress<br />and proud of it.</p>
          </div>
          <a className="scroll-cue" href="#skills"><span></span> Scroll to discover</a>
          <span className="hero-side-note" aria-hidden="true">A PORTFOLIO IN MOTION</span>
        </section>

        <section className="skills section-shell section-pad" id="skills" aria-labelledby="skills-title">
          <div className="section-heading reveal"><p className="eyebrow">01 <span className="eyebrow-divider">/</span> Tools &amp; ways of thinking</p><h2 id="skills-title">Technical <span>skills.</span></h2></div>
          <div className="skills-layout">
            <p className="skills-intro reveal">A growing technical toolkit spanning responsive interfaces, modern JavaScript, server-side development, databases, and AI/ML fundamentals.</p>
            <div className="skill-list reveal">
              {[
                ['HTML5 & CSS3', 'FRONTEND'],
                ['JavaScript', 'PROGRAMMING'],
                ['React.js', 'FRONTEND'],
                ['TypeScript', 'TYPE-SAFE JAVASCRIPT'],
                ['Node.js & Express.js', 'BACKEND'],
                ['PHP', 'SERVER-SIDE'],
                ['MySQL', 'DATABASE'],
                ['MongoDB', 'DATABASE'],
                ['Python', 'AI / ML'],
                ['Git & GitHub', 'VERSION CONTROL'],
                ['Responsive Design', 'UX / UI'],
                ['REST APIs', 'INTEGRATION'],
                ['Problem Solving', 'SOFTWARE ENGINEERING'],
              ].map(([name, type], index) => (
                <div className="skill-row" key={name}>
                  <span className="skill-number">{String(index + 1).padStart(2, '0')}</span>
                  <span className="skill-name">{name}</span>
                  <span className="skill-type">{type}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="capabilities-grid reveal" aria-label="Project-built capabilities">
            <div><span>01</span><h3>Responsive Interfaces</h3><p>Accessible layouts built with HTML, CSS, JavaScript, React, and TypeScript.</p></div>
            <div><span>02</span><h3>Full-Stack Applications</h3><p>Frontend experiences connected to PHP, MySQL, Node.js, Express.js, and MongoDB systems.</p></div>
            <div><span>03</span><h3>Interactive Experiences</h3><p>Browser games and dynamic campus tools with real-time user interactions.</p></div>
            <div><span>04</span><h3>Data-Driven Platforms</h3><p>Database-backed student, voting, marketplace, and job-search project capabilities.</p></div>
          </div>
          <div className="skills-foot reveal"><span>BUILDING WITH PURPOSE</span><span className="skills-foot-line"></span><span>LEARNING CONTINUOUSLY</span></div>
        </section>

        <section className="projects section-shell section-pad" id="projects" aria-labelledby="projects-title">
          <div className="section-heading section-heading-row reveal"><div><p className="eyebrow">02 <span className="eyebrow-divider">/</span> Selected projects</p><h2 id="projects-title">Things I've <span>made.</span></h2></div><p className="heading-aside">A selection of my projects.<br />More work on the way.</p></div>
          <div className="project-grid">
            {projects.map((project, index) => (
              <article className="project-card reveal" key={project.name}>
                <div className={`project-visual project-visual-${project.visual}`} aria-hidden="true">
                  <span className="visual-kicker">{project.category}</span>
                  <strong className="visual-title">{project.visualTitle}</strong>
                  <span className="visual-detail">{project.visualDetail}</span>
                  <span className="project-art-label">PROJECT / {String(index + 1).padStart(2, '0')}</span>
                </div>
                <div className="project-meta"><span>{String(index + 1).padStart(2, '0')} — PROJECT</span><span>{project.category}</span></div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <dl className="project-details">
                  <div><dt>My role</dt><dd>{project.role}</dd></div>
                  <div><dt>Key focus</dt><dd>{project.highlight}</dd></div>
                </dl>
                <div className="project-stack" aria-label="Technologies used">
                  {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
                </div>
                {project.liveUrl || project.repoUrl ? (
                  <div className="project-actions">
                    {project.liveUrl && <a className="project-link" href={project.liveUrl} target="_blank" rel="noopener noreferrer">Live demo <span aria-hidden="true">↗</span></a>}
                    {project.repoUrl && <a className="project-link" href={project.repoUrl} target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>}
                  </div>
                ) : (
                  <a className="project-link" href="#contact">Discuss this project <span aria-hidden="true">↗</span></a>
                )}
              </article>
            ))}
          </div>
        </section>

        <section className="contact section-shell" id="contact" aria-labelledby="contact-title">
          <div className="contact-top reveal"><p className="eyebrow">03 <span className="eyebrow-divider">/</span> Have something in mind?</p><h2 id="contact-title">Let's make<br /><span>something good.</span></h2><p>Questions, ideas, collaborations, or a friendly hello: my inbox is open.</p><div className="contact-links" aria-label="Direct contact options"><a href="mailto:mimgibore@gmail.com">mimgibore@gmail.com <span aria-hidden="true">↗</span></a><a href="https://www.linkedin.com/in/asinakech-gibore-6a9690452" target="_blank" rel="noopener noreferrer">LinkedIn — Asinakech Gibore <span aria-hidden="true">↗</span></a><a href="https://github.com/mimimimigibore-droid" target="_blank" rel="noopener noreferrer">GitHub — mimimimigibore-droid <span aria-hidden="true">↗</span></a></div></div>
          <form className="contact-form reveal" onSubmit={handleSubmit}>
            <label htmlFor="contact-name">Your name</label>
            <input id="contact-name" name="name" type="text" placeholder="Name" autoComplete="name" required />
            <label htmlFor="contact-email">Your email</label>
            <input id="contact-email" name="email" type="email" placeholder="you@example.com" autoComplete="email" required />
            <label htmlFor="contact-message">A little about your idea</label>
            <textarea id="contact-message" name="message" rows="3" placeholder="Write a message..." required></textarea>
            <button className="button button-light" type="submit">Send message <span aria-hidden="true">↗</span></button>
            <p className="form-status" aria-live="polite">{formStatus}</p>
          </form>
          <div className="contact-footer"><span>ASINAKECH <span className="hero-period">.</span></span><a href="#home">Back to top ↑</a><span>MADE WITH CURIOSITY</span></div>
        </section>
      </main>
      <footer className="site-footer"><span>© {year} Asinakech</span><span>A little more every day.</span></footer>
    </>
  )
}

export default App

import React from 'react'
import { createRoot } from 'react-dom/client'
import { Brain, Coffee, SkillMark, Trail } from './art.jsx'
import { experience, profile, projects, skills } from './content.js'
import portrait from './justin-greenlee.webp'
import landscapes from './create-landscapes-dfw.webp'
import resumePdf from './justin-greenlee-resume.pdf?url'
import './style.css'

function Sidebar({ isAbout }) {
  const home = isAbout ? './index.html' : ''
  return (
    <aside className="sidebar" aria-label="About this site">
      <div className="sidebar-inner">
        <a href={home + "#top"} className="identity">
          <img className="portrait" src={portrait} width="780" height="960" alt="" />
          <span className="identity-name">{profile.name}</span>
          <span className="identity-role">{profile.role}</span>
        </a>
        <nav aria-label="Portfolio">
          <a href={home + '#work'}>Projects</a>
          <a href="./about.html" aria-current={isAbout ? 'page' : undefined}>About</a>
          <a href={home + '#lab-notes'}>Lab Notes <span>Coming soon</span></a>
          <a href={home + '#contact'}>Contact</a>
        </nav>
      </div>
    </aside>
  )
}

function ProjectArtwork({ theme }) {
  if (theme === 'scatterbrain') return <Brain />
  if (theme === 'pathlings') return <Trail />
  return <img className="project-art landscape-image" src={landscapes} width="1348" height="926" alt="Create Landscapes DFW homepage showing its seasonal services and request-a-quote button" decoding="async" />
}

function LinkMark() {
  return (
    <svg className="link-mark" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M4 12 12 4m-6 0h6v6"/>
    </svg>
  )
}

function ContactIcon({ kind }) {
  return (
    <svg className="contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {kind === 'github' && <>
        <path d="M8.5 19c-3.6 1.1-3.4-2.6-5.5-3.2M15.5 21v-3.6c0-1-.3-1.7-.8-2.2 3.1-.4 5.3-1.5 5.3-5a4 4 0 0 0-1.1-2.9c.3-1 .3-2.2-.2-3.3-1.2 0-2.3.5-3.2 1.2a11 11 0 0 0-7 0C7.6 4.5 6.5 4 5.3 4c-.5 1.1-.5 2.3-.2 3.3A4 4 0 0 0 4 10.2c0 3.5 2.2 4.6 5.3 5-.5.5-.8 1.2-.8 2.2V21"/>
      </>}
      {kind === 'linkedin' && <>
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M8 10.5v6m4-6v6m0-3.5a2.5 2.5 0 0 1 5 0v3.5" />
        <circle cx="8" cy="7.5" r=".65" fill="currentColor" stroke="none" />
      </>}
      {kind === 'email' && <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3.5 7.5 8.5 6 8.5-6" />
      </>}
    </svg>
  )
}

function SectionLabel({ children }) {
  return <p className="section-label">{children}</p>
}

function Project({ project }) {
  return (
    <article className={`project project--${project.theme}`} id={project.id} aria-labelledby={`${project.id}-title`}>
      <div className="section-inner">
        <p className="project-tagline">
          {project.tagline}
          {project.theme === 'landscapes' && (
            <svg className="tagline-vine" viewBox="0 0 54 24" fill="none" aria-hidden="true" focusable="false">
              <path d="M1 20c13 3 22-1 28-7 5-5 8-7 15-9M30 12c0-5-2-7-7-8 0 5 3 8 7 8ZM39 6c4 1 9-1 13-5-7-1-11 1-13 5Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </p>
        <div className="project-grid">
          <div className="project-copy">
            <h3 id={`${project.id}-title`}>{project.name}</h3>
            <p>{project.summary}{project.emphasis && <> <strong>{project.emphasis}</strong></>}</p>
            <span className={`status ${project.status === 'Live' ? 'status--live' : ''}`}>{project.status}</span>
          </div>
          <div className="project-frame"><ProjectArtwork theme={project.theme} /></div>
        </div>
        <details className="project-details">
          <summary aria-label={`Project notes: ${project.name}`}>
            Project notes
            <svg className="detail-chevron" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
              <path d="m3.5 6 4.5 4.5L12.5 6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </summary>
          <div className="detail-body">
            {project.details.map((part) => <p key={part}>{part}</p>)}
            {project.href && <a href={project.href}>{project.linkLabel} <LinkMark /></a>}
          </div>
        </details>
      </div>
    </article>
  )
}

function Experience() {
  return (
    <section className="page-section experience" id="experience" aria-labelledby="experience-title">
      <div className="section-inner">
        <SectionLabel>Engineering</SectionLabel>
        <h2 id="experience-title">Experience</h2>
        <ul className="experience-list">
          {experience.map(({ company, period, focus, summary }) => (
            <li key={company}>
              <div className="experience-heading">
                <h3>{company}</h3>
                <span>{period}</span>
              </div>
              <p className="experience-focus">{focus}</p>
              <p>{summary}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function SkillList() {
  return (
    <section className="skills page-section" aria-labelledby="skills-title">
      <div className="section-inner">
        <SectionLabel>Toolkit</SectionLabel>
        <h2 id="skills-title">What I build with</h2>
        <dl>
          {skills.map(({ group, items }) => (
            <div className="skill-row" key={group}>
              <dt>{group}</dt>
              <dd>
                <ul>{items.map((name) => <li key={name}>{!['REST / OpenAPI', 'Jest', 'Datadog'].includes(name) && <SkillMark name={name} />}<span>{name}</span></li>)}</ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

function Home() {
  return (
    <>
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="section-inner">
            <div className="intro-card">
              <p className="intro-label">Full stack developer / Dallas, TX</p>
              <h1 id="hero-title">{profile.heading}</h1>
              <p>I’m a <strong>senior full stack developer</strong> in Dallas with 10+ years in software engineering. I specialize in <strong>frontend architecture</strong>, API development, and building and maintaining large-scale web applications.</p>
            </div>
          </div>
        </section>
        <section id="work" aria-labelledby="work-title">
          <div className="page-section projects-intro">
            <div className="section-inner">
              <h2 id="work-title">Projects</h2>
              <p className="hero-mission">I’m here to invite people back into <em>the joy of creating.</em></p>
              <p className="hero-lead">Most days, that means…</p>
            </div>
          </div>
          {projects.map((project) => <Project key={project.id} project={project} />)}
        </section>
        <SkillList />
        <section className="page-section page-section--about" id="about" aria-labelledby="about-title">
          <div className="section-inner">
            <SectionLabel>About</SectionLabel>
            <h2 id="about-title">A little more about me</h2>
            <div className="readable">
              <p>At LTK, I’ve led cross-platform feature launches, modernized frontend tooling, and established recurring operational reviews to improve monitoring, incident follow-up, and on-call practices. Outside work, I run two homebrew D&amp;D campaigns, play guitar and piano, and enjoy hiking with my dog, Lala.</p>
              <p className="about-next"><a href="./about.html">More about me and my experience</a></p>
            </div>
          </div>
        </section>
        <section className="page-section" id="lab-notes" aria-labelledby="lab-notes-title">
          <span id="blog" className="section-anchor" aria-hidden="true" />
          <div className="section-inner">
            <SectionLabel>Lab Notes</SectionLabel>
            <h2 id="lab-notes-title">Lab Notes <span className="upcoming">Coming soon</span></h2>
            <p>Small field notes from the workbench: things I’m building, lessons I’m learning, and ideas I’m not ready to leave alone yet.</p>
          </div>
        </section>
    </>
  )
}

function About() {
  return (
    <>
      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="section-inner">
          <div className="intro-card">
            <p className="intro-label">Full stack developer / Dallas, TX</p>
            <h1 id="hero-title">About me</h1>
            <p>I’m Justin Greenlee. I design and build <strong>web applications, APIs, and data integrations.</strong> My work includes technical design, cross-platform delivery, and production reliability.</p>
          </div>
          <a className="resume-download" href={resumePdf} download="Justin-Greenlee-Resume.pdf">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
              <path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4" />
            </svg>
            Download résumé (PDF)
          </a>
        </div>
      </section>
      <Experience />
      <section className="page-section page-section--about" aria-labelledby="craft-title">
        <div className="section-inner">
          <SectionLabel>How I work</SectionLabel>
          <h2 id="craft-title">Making systems easier to work on</h2>
          <div className="readable about-prose">
            <p>I help shape engineering standards through <strong>design reviews and design system work.</strong> I also started a recurring operational review where we trace repeat errors, tune monitors, and standardize on-call reporting so fixes don’t get lost at handoff.</p>
            <p>I develop <strong>AI-assisted workflows</strong> for code review, dependency discovery, and repetitive engineering tasks. I use them to support, rather than replace, engineering judgment.</p>
          </div>
        </div>
      </section>
      <section className="page-section" aria-labelledby="off-clock-title">
        <div className="section-inner">
          <SectionLabel>Off the clock</SectionLabel>
          <h2 id="off-clock-title">A beginner again</h2>
          <div className="readable about-prose">
            <p>I’m learning drawing and photography alongside my work as a software engineer. <a href="./index.html#scatterbrain-labs">Scatterbrain Labs</a> is where I document those experiments and share what I learn.</p>
            {profile.about.map((line) => <p key={line}>{line}</p>)}
          </div>
        </div>
      </section>
    </>
  )
}

function App({ isAbout }) {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Sidebar isAbout={isAbout} />
      <main id="main" tabIndex="-1">
        {isAbout ? <About /> : <Home />}
        <section className="page-section page-section--contact" id="contact" aria-labelledby="contact-title">
          <div className="section-inner">
            <SectionLabel>Say hello</SectionLabel>
            <h2 id="contact-title">Find me online</h2>
            <ul className="contact-links">
              <li><a href={profile.github}><ContactIcon kind="github" /><span>GitHub</span> <LinkMark /></a></li>
              <li><a href={profile.linkedin}><ContactIcon kind="linkedin" /><span>LinkedIn</span> <LinkMark /></a></li>
              <li><a href={profile.email}><ContactIcon kind="email" /><span>Email me</span> <LinkMark /></a></li>
            </ul>
          </div>
        </section>
        <footer className="site-footer">
          <div className="section-inner">
            <div className="footer-coffee">
              <Coffee steam />
              <p>Buy me a coffee <small>Coming later</small></p>
            </div>
            <div className="footer-signoff">
              <p className="footer-name">{profile.name}</p>
              <p>Dallas, Texas.</p>
              <nav className="footer-social" aria-label="Footer contact links">
                <a href={profile.github} aria-label="GitHub"><ContactIcon kind="github" /></a>
                <a href={profile.linkedin} aria-label="LinkedIn"><ContactIcon kind="linkedin" /></a>
                <a href={profile.email} aria-label="Email me"><ContactIcon kind="email" /></a>
              </nav>
            </div>
          </div>
        </footer>
      </main>
    </>
  )
}

const root = document.getElementById('root')
createRoot(root).render(<App isAbout={root.dataset.page === 'about'} />)


import { motion } from 'framer-motion'
import {
  ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail,
  Code2, BrainCircuit, Database, Terminal, Workflow, ShieldCheck,
  ExternalLink, MapPin, Sparkles
} from 'lucide-react'

const EMAIL = 'jjeleong@gmail.com'
const GMAIL_LINK = `https://mail.google.com/mail/?view=cm&to=${EMAIL}&su=${encodeURIComponent('Contact from your portfolio')}`

const projects = [
  {
    number: '01',
    name: 'DocuSearch',
    type: 'AI · BACKEND · INFORMATION RETRIEVAL',
    description: 'An intelligent document search API that turns PDF and text files into a searchable knowledge base, combining semantic retrieval with a local language model to answer questions grounded in source passages.',
    stack: ['Python', 'FastAPI', 'ChromaDB', 'Sentence Transformers', 'RAG', 'Pytest', 'Docker'],
    outcome: 'Document ingestion · Semantic search · Source-grounded answers',
    status: 'Personal project',
    className: 'project-blue',
    icon: <BrainCircuit size={25} />,
    github: ''
  },
  {
  number: '02',
  name: 'ZapComics',
  type: 'DESKTOP APPLICATION · JAVA',
  description:
    'A comic book browsing and collection management application developed in a six-member team. Integrates the Comic Vine REST API to retrieve comic book information and provides tools to organize personal collections, favorites and custom lists.',
  stack: ['Java', 'SQLite', 'JDBC', 'REST API', 'JSON', 'Maven', 'Swing', 'MVC'],
  outcome: 'Comic browsing · Collection management · API integration',
  status: 'Academic project',
  className: 'project-green',
  icon: <Workflow size={25} />,
  github: ''
}, 
  {
    number: '03',
    name: 'Quadrimon',
    type: 'C++ · COMPUTER VISION · 3D',
    description: 'A 3D turn-based combat game that recognizes physical cards through a webcam. OpenCV feature matching connects detected cards to gameplay, while Qt and OpenGL power the desktop interface and 3D environment.',
    stack: ['C++17', 'OpenCV', 'SIFT', 'FLANN', 'Qt', 'OpenGL', 'CMake'],
    outcome: 'Real-time card recognition · 3D rendering · Game mechanics',
    status: 'Academic project',
    className: 'project-purple',
    icon: <Code2 size={25} />,
    github: ''
  }
]

const skills = [
  { title: 'Languages', items: 'Python · Java · C++ · JavaScript · TypeScript · SQL · Bash', icon: <Terminal /> },
  { title: 'Backend & APIs', items: 'FastAPI · Spring Boot · REST APIs · Django · Pydantic', icon: <Code2 /> },
  { title: 'AI & Data', items: 'LLM integration · RAG · pandas · NumPy · scikit-learn · ChromaDB', icon: <BrainCircuit /> },
  { title: 'Databases & Tools', items: 'PostgreSQL · SQLite · Git · Docker · GitHub Actions · Linux', icon: <Database /> },
  { title: 'Testing & Automation', items: 'pytest · Appium · unittest · CI/CD · Android automation', icon: <Workflow /> },
  { title: 'Systems & Security', items: 'Networking · Linux · Cryptography · OpenCV · IPsec · OSPF', icon: <ShieldCheck /> },
]

function App() {
  return (
    <div className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="nav wrap">
        <a className="brand" href="#top" aria-label="Jean Leong home">
          <span className="brand-mark">JL</span>
          <span>JEAN LEONG<span className="brand-dot">.</span></span>
        </a>
        <nav>
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a className="nav-contact" href="#contact">
            Let's talk <ArrowUpRight size={14} />
          </a>
        </nav>
      </header>

      <main id="top">
        <section className="hero wrap">
          <motion.div
            className="hero-copy"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .7 }}
          >
            <div className="eyebrow">
              <span className="status-dot" />
              OPEN TO SOFTWARE ENGINEERING OPPORTUNITIES
            </div>

            <h1>
              Building useful<br />
              <span className="gradient-text">software,</span><br />
              one problem at a time.
            </h1>

            <p className="hero-lede">
              I'm Jean Jedidia Leong, a computer science and networks engineering graduate interested in backend development, Python, automation and applied AI.
            </p>

            <div className="hero-actions">
              <a className="button button-primary" href="#work">
                Explore my work <ArrowDownRight size={17} />
              </a>
              <a
                className="button button-quiet"
                href={GMAIL_LINK}
                target="_blank"
                rel="noreferrer"
              >
                Get in touch <ArrowUpRight size={16} />
              </a>
            </div>

            <div className="hero-meta">
              <span><MapPin size={14} /> France</span>
              <span className="meta-sep">/</span>
              <span>FR · EN</span>
              <span className="meta-sep">/</span>
              <span>Software Engineering</span>
            </div>
          </motion.div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: .96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: .8, delay: .15 }}
          >
            <div className="orbit orbit-a" />
            <div className="orbit orbit-b" />

            <div className="profile-card">
              <div className="profile-top">
                <span>ENGINEERING / SOFTWARE</span>
                <span className="live-indicator">● AVAILABLE</span>
              </div>
              <div className="monogram">JL<span>.</span></div>
              <div className="profile-bottom">
                <div>
                  <strong>Jean Jedidia Leong</strong>
                  <small>Software Engineer</small>
                </div>
                <Sparkles size={20} />
              </div>
            </div>

            <div className="float-chip chip-python">
              <span className="chip-symbol">Py</span> Python
            </div>
            <div className="float-chip chip-ai">
              <BrainCircuit size={16} /> Applied AI
            </div>
            <div className="float-chip chip-api">
              <Code2 size={16} /> Backend APIs
            </div>
            <div className="visual-caption">
              CURIOSITY → ENGINEERING → IMPACT
            </div>
          </motion.div>

          <a href="#work" className="scroll-cue">
            <span /> SCROLL TO EXPLORE
          </a>
        </section>

        <section className="section wrap" id="work">
          <div className="section-heading">
            <div>
              <div className="eyebrow">SELECTED WORK / 01—03</div>
              <h2>
                Projects that turn<br />
                <span className="muted-heading">ideas into software.</span>
              </h2>
            </div>
            <p>
              A selection of academic and personal projects across AI, backend engineering, full-stack development and computer vision.
            </p>
          </div>

          <div className="project-list">
            {projects.map((project, index) => (
              <motion.article
                className={`project-card ${project.className}`}
                key={project.name}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: .2 }}
                transition={{ duration: .55, delay: index * .08 }}
              >
                <div className="project-number">{project.number}</div>
                <div className="project-main">
                  <div className="project-type">{project.type}</div>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="project-stack">
                    {project.stack.map(tag => <span key={tag}>{tag}</span>)}
                  </div>
                  <div className="project-outcome">
                    <span>FOCUS</span>{project.outcome}
                  </div>
                </div>
                <div className="project-side">
                  <div className="project-art">
                    {project.icon}
                    <span>{project.number}</span>
                  </div>
                  <div className="project-status">{project.status}</div>
                </div>
              </motion.article>
            ))}
          </div>          
        </section>

        <section className="about-section" id="about">
          <div className="wrap about-grid">
            <div>
              <div className="eyebrow">A LITTLE ABOUT ME / 02</div>
              <h2>
                Engineer by training.<br />
                <span className="muted-heading">Builder by curiosity.</span>
              </h2>
            </div>

            <div className="about-copy">
              <p className="about-lead">
                I graduated from Télécom Saint-Étienne with an engineering degree in Computer Science and Networks, combining software development, systems knowledge and applied cryptography.
              </p>
              <p>
                During my internship at HONOR, I worked on Python automation and AI-assisted ticket analysis. I built tools that reduced repetitive Android device setup from around two hours to 20 minutes, and helped improve ticket classification accuracy from 65% to 87% on a 100-ticket benchmark.
              </p>
              <p>
                I enjoy understanding how systems work end to end: from data and APIs to user-facing applications, testing and deployment. I'm currently looking for an opportunity to grow as a software engineer and contribute to practical products.
              </p>

              <div className="education-line">
                <span>EDUCATION</span>
                <strong>Télécom Saint-Étienne</strong>
                <small>Engineering Degree · Computer Science & Networks · 2022–2026</small>
              </div>
              <div className="education-line">
                <span>INTERNATIONAL EXPERIENCE</span>
                <strong>National Sun Yat-sen University</strong>
                <small>Exchange semester · Cryptography · Taiwan · 2025–2026</small>
              </div>
            </div>
          </div>
        </section>

        <section className="section wrap" id="experience">
          <div className="eyebrow">EXPERIENCE / 03</div>
          <h2>Where I've <span className="muted-heading">contributed.</span></h2>

          <div className="experience-list">
            <div className="experience-item">
              <div className="experience-date">APR — OCT 2026</div>
              <div>
                <h3>Software & QA Automation Intern <span>@ HONOR</span></h3>
                <p>
                  Developed Python automation for Android device setup and an AI-assisted ticket classification pipeline using a local Qwen2.5 model, data processing and evaluation scripts.
                </p>
                <div className="mini-tags">Python · Appium · pandas · llama.cpp · scikit-learn</div>
              </div>
            </div>

            <div className="experience-item">
              <div className="experience-date">MAY — JUN 2023</div>
              <div>
                <h3>Software Development Intern <span>@ ADN Conseil</span></h3>
                <p>
                  Created interactive ERP tutorials and contributed to the development of a company showcase website.
                </p>
                <div className="mini-tags">Web development · HTML · CSS · JavaScript</div>
              </div>
            </div>
          </div>
        </section>

        <section className="skills-section" id="skills">
          <div className="wrap">
            <div className="eyebrow">TOOLKIT / 04</div>
            <h2>Tools I work <span className="muted-heading">with.</span></h2>
            <div className="skills-grid">
              {skills.map(skill => (
                <div className="skill-card" key={skill.title}>
                  <div className="skill-icon">{skill.icon}</div>
                  <h3>{skill.title}</h3>
                  <p>{skill.items}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section wrap" id="contact">
          <div className="eyebrow">HAVE A PROJECT OR OPPORTUNITY?</div>
          <h2>
            Let's build<br />
            <span className="gradient-text">something meaningful.</span>
          </h2>
          <p>
            I'm open to junior software engineering opportunities and conversations about backend development, Python, automation and AI.
          </p>         

          <div className="social-links">
            <a href={GMAIL_LINK} target="_blank" rel="noreferrer">
              <Mail size={17} /> Email
            </a>
            <a href="https://github.com/jjeleong" target="_blank" rel="noreferrer">
              <Github size={17} /> GitHub <ExternalLink size={12} />
            </a>
            <a href="https://www.linkedin.com/in/jean-jedidia-leong-401056258/" target="_blank" rel="noreferrer">
              <Linkedin size={17} /> LinkedIn <ExternalLink size={12} />
            </a>
          </div>
        </section>
      </main>

      <footer className="footer wrap">
        <a className="brand" href="#top">
          <span className="brand-mark">JL</span>
          <span>JEAN LEONG<span className="brand-dot">.</span></span>
        </a>
        <span>Designed & built with care · © 2026</span>
        <a href="#top">BACK TO TOP ↑</a>
      </footer>
    </div>
  )
}

export default App

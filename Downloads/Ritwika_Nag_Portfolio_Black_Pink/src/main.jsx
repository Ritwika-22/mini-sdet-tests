import React from "react";
import ReactDOM from "react-dom/client";
import { Github, Linkedin, Mail, ArrowUpRight, ExternalLink, Sparkles, Code2, BrainCircuit, Server, Workflow, ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import "./styles.css";

const profile = {
  name: "Ritwika Nag",
  headline: "AI/ML • GenAI • Software Development",
  intro:
    "I build intelligent, practical software systems across AI/ML, GenAI, backend APIs, cloud infrastructure, automation and full-stack development.",
  email: "ritwikanag37@gmail.com",
  github: "https://github.com/Ritwika-22",
  linkedin: "https://www.linkedin.com/in/ritwika-nag22/",

};

const projects = [
  {
    number: "01",
    title: "SentinelForge",
    type: "Privacy-First AI Coding Assistant",
    description:
      "An AI coding assistant using RAG, MCP and local LLMs for code and document analysis, with repository upload, semantic retrieval and AI-assisted code workflows.",
    stack: ["Python", "FastAPI", "React", "Ollama", "ChromaDB", "RAG", "MCP"],
    github: "https://github.com/Ritwika-22/SentinelForge",
  },

  {
    number: "02",
    title: "AI Sales Roleplay Voice Bot",
    type: "AI Voice / Sales Training",
    description:
      "An AI voice bot that simulates realistic B2B sales conversations using dynamic customer personas, objections and follow-up questions with real-time voice interaction.",
    stack: ["React", "JavaScript", "Vapi AI", "REST APIs", "Vercel"],
    github: "https://github.com/Ritwika-22/AI-Sales-Roleplay-Voice-Bot",
    demo: "https://sales-roleplay-bot-dusky.vercel.app/",
  },

  {
    number: "03",
    title: "AVOCADO",
    type: "Machine Learning Clustering Platform",
    description:
      "An end-to-end ML web application for K-Means clustering on uploaded datasets, with automated preprocessing, Elbow Method cluster selection, REST APIs and downloadable reports.",
    stack: ["Python", "FastAPI", "Scikit-learn", "Pandas", "K-Means"],
    github: "https://github.com/Ritwika-22/Avocado",
    demo: "https://avocado-j7op.onrender.com/",
  },

  {
    number: "04",
    title: "Automated Lead Profiling Workflow",
    type: "AI Automation / Workflow",
    description:
      "An automated lead qualification workflow that captures visitor details, browsing history and chat interactions, then uses API-based workflows for lead categorization and routing.",
    stack: ["n8n", "Webhooks", "JavaScript", "APIs"],
    github: "https://github.com/Ritwika-22/Automated-Lead-Profiling-Workflow",
    demo: "https://lead-profiling-website.vercel.app/",
  },
];

const skills = [
  { icon: BrainCircuit, title: "AI & ML", items: "Machine Learning • Deep Learning • NLP • Generative AI" },
  { icon: Code2, title: "Development", items: "Python • C++ • SQL • JavaScript • React • TypeScript" },
  { icon: Server, title: "Backend & APIs", items: "FastAPI • Flask • REST APIs • Webhooks • Firebase" },
  { icon: Workflow, title: "Cloud & Automation", items: "AWS • Terraform • Docker • Git • GitHub • CI/CD • n8n" },
];

function SectionHeading({ eyebrow, title, text }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

function ProjectVisual({ projectIndex }) {
  if (projectIndex === 0) {
    return (
      <div className="project-visual project-visual-pink sentinel-visual">
        <div className="mini-terminal">
          <div className="mini-terminal-top"><span/><span/><span/></div>
          <div className="mini-terminal-body">
            <p><span>›</span> scanning repository...</p>
            <p><span>›</span> retrieving context...</p>
            <p><span>›</span> MCP connected <b>✓</b></p>
            <p><span>›</span> local LLM ready</p>
            <div className="terminal-progress"><div/></div>
            <small>SENTINELFORGE_AI_READY</small>
          </div>
        </div>
      </div>
    );
  }

  if (projectIndex === 1) {
    return (
      <div className="project-visual project-visual-pink voice-visual">
        <div className="voice-orb"><span>AI</span></div>
        <div className="waveform">
          {Array.from({ length: 18 }).map((_, i) => <i key={i} style={{"--i": i}} />)}
        </div>
        <div className="voice-status"><span/> LIVE VOICE SESSION</div>
        <small>VAPI AI • CUSTOMER SIMULATION</small>
      </div>
    );
  }

  if (projectIndex === 2) {
    return (
      <div className="project-visual project-visual-pink avocado-visual">
        <div className="chart-label">K-MEANS CLUSTERS</div>
        <div className="cluster-chart">
          <span className="point p1"/><span className="point p2"/><span className="point p3"/>
          <span className="point p4"/><span className="point p5"/><span className="point p6"/>
          <span className="point p7"/><span className="point p8"/><span className="point p9"/>
          <span className="point p10"/><span className="point p11"/><span className="point p12"/>
        </div>
        <div className="chart-footer">
          <span>ELBOW METHOD</span><strong>OPTIMAL K = 3</strong>
        </div>
      </div>
    );
  }

  return (
    <div className="project-visual project-visual-pink workflow-visual">
      <div className="flow-node visitor">VISITOR</div>
      <div className="flow-line"><span/></div>
      <div className="flow-node openai">OPENAI</div>
      <div className="flow-line"><span/></div>
      <div className="flow-node qualified">QUALIFIED</div>
      <div className="flow-line"><span/></div>
      <div className="flow-node sheets">SHEETS + GMAIL</div>
      <small>n8n AUTOMATED PIPELINE</small>
    </div>
  );
}

function App() {
  const [projectIndex, setProjectIndex] = React.useState(0);
  
  React.useEffect(() => {
    const handleMouseMove = (e) => {
      document.documentElement.style.setProperty(
        "--mouse-x",
        `${e.clientX}px`
      );

      document.documentElement.style.setProperty(
        "--mouse-y",
        `${e.clientY}px`
      );
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  const nextProject = () => setProjectIndex((projectIndex + 1) % projects.length);
  const prevProject = () => setProjectIndex((projectIndex - 1 + projects.length) % projects.length);

  return (
    <div className="app">
      <nav className="nav">
        <a href="#home" className="logo">Ritwika Nag<span>.</span></a>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
        <a className="nav-cta" href="#projects">View work <ArrowUpRight size={16}/></a>
      </nav>

      <main>
        <section id="home" className="hero">
          <div className="hero-glow glow-one" />
          <div className="hero-glow glow-two" />
          <motion.div
            className="hero-copy"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="availability"><span /> Open to internship opportunities</div>
            <p className="hero-kicker">B.Tech CSE • AI & ML • Software Engineering</p>
            <h1>Building <em>intelligent</em> software that solves real problems.</h1>
            <p className="hero-intro">{profile.intro}</p>
            <div className="hero-actions">
              <a className="button primary" href="#projects">Explore projects <ArrowUpRight size={18}/></a>
              
            </div>
            <div className="socials">
              <a href={profile.github} target="_blank" rel="noreferrer"><Github size={18}/> GitHub</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18}/> LinkedIn</a>
              <a href={`mailto:${profile.email}`}><Mail size={18}/> Email</a>
            </div>
          </motion.div>

          <motion.div
            className="hero-card"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <div className="terminal-top"><span/><span/><span/></div>
            <div className="terminal-body">
              <div><span className="muted">const</span> <span className="accent">developer</span> = &#123;</div>
              <div className="indent">focus: <span>"AI + Software"</span>,</div>
              <div className="indent">build: [<span>"ML"</span>, <span>"GenAI"</span>, <span>"APIs"</span>],</div>
              <div className="indent">mindset: <span>"learn → build → improve"</span></div>
              <div>&#125;;</div>
              <div className="cursor">_</div>
            </div>
          </motion.div>
        </section>

        <section id="about" className="section about">
          <SectionHeading eyebrow="01 / ABOUT" title="More than just an AI/ML student." />
          <div className="about-grid">
            <p>
              I’m Ritwika, a final-year B.Tech CSE student specializing in AI & ML. My interests sit at the intersection of
              artificial intelligence and software engineering. I enjoy taking an idea from a problem statement to a working,
              deployable product.
            </p>
            <p>
              My projects span AI/ML, Generative AI, backend development, APIs, automation and full-stack applications.
              I care about understanding the system end-to-end — not just training a model, but making the technology useful.
            </p>
          </div>
        </section>

        <section id="skills" className="section">
          <SectionHeading eyebrow="02 / TOOLKIT" title="What I work with" text="A practical stack built around AI, software engineering and automation." />
          <div className="skills-grid">
            {skills.map(({icon: Icon, title, items}) => (
              <motion.div className="skill-card" key={title} whileHover={{ y: -5 }}>
                <div className="skill-icon"><Icon size={21}/></div>
                <h3>{title}</h3>
                <p>{items}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="projects" className="section projects">
          <SectionHeading eyebrow="03 / SELECTED WORK" title="Projects that show how I build." text="End-to-end work across AI, GenAI, backend systems and automation." />
          <div className="project-slider-shell">
            <div className="slider-controls">
              <button onClick={prevProject} aria-label="Previous project"><ChevronLeft size={18}/></button>
              <div className="slider-count"><span>{String(projectIndex + 1).padStart(2, "0")}</span> / 04</div>
              <button onClick={nextProject} aria-label="Next project"><ChevronRight size={18}/></button>
            </div>

            <motion.div
              key={projects[projectIndex].title}
              className="project-slide"
              initial={{ opacity: 0, x: 60, rotateX: 4 }}
              animate={{ opacity: 1, x: 0, rotateX: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
            >
              <div className="project-number">{projects[projectIndex].number}</div>
              <div className="project-main">
                <div className="project-meta">{projects[projectIndex].type}</div>
                <h3>
                  {projects[projectIndex].title}
                  {projectIndex === 0 && (
                    <span className="ongoing-label">(Ongoing)</span>
                  )}
                </h3>
                <p>{projects[projectIndex].description}</p>
                <div className="tags">{projects[projectIndex].stack.map(tag => <span key={tag}>{tag}</span>)}</div>
                <div className="project-links">
                  <a href={projects[projectIndex].github} target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a>
                  {projectIndex !== 0 && projects[projectIndex].demo !== "PASTE_LIVE_DEMO_URL" &&
                    <a href={projects[projectIndex].demo} target="_blank" rel="noreferrer"><ExternalLink size={17}/> Live demo</a>}
                  {projectIndex !== 0 && projects[projectIndex].demo === "PASTE_LIVE_DEMO_URL" &&
                    <span className="missing-link"><ExternalLink size={17}/> Live demo link needed</span>}
                </div>
              </div>

              <ProjectVisual projectIndex={projectIndex} />
              
            </motion.div>

            <div className="slider-dots">
              {projects.map((p, i) => (
                <button key={p.title} className={i === projectIndex ? "active" : ""} onClick={() => setProjectIndex(i)} aria-label={`Show ${p.title}`} />
              ))}
            </div>
          </div>
        </section>

        <section className="section proof">
          <div className="proof-box">
            <span className="eyebrow">BUILDING IN PUBLIC</span>
            <h2>Curious by default. Practical by design.</h2>
            <p>Academic projects, industry-collaborated training and independent builds keep me learning across AI, software engineering, cloud and automation.</p>
            <div className="proof-pills">
              <span>AWS DevOps Initiative</span>
              <span>Google Cloud Terraform</span>
              <span>100+ LeetCode Problems</span>
            </div>
          </div>
        </section>

        <section id="contact" className="section contact">
          <span className="eyebrow">04 / CONTACT</span>
          <h2>Have a problem worth building?</h2>
          <p>I’m open to internship opportunities and interesting projects across AI/ML and software development.</p>
          <a className="button primary" href={`mailto:${profile.email}`}>Let’s talk <Mail size={18}/></a>
        </section>
      </main>

      <footer>
        <span>© 2026 Ritwika Nag</span>
        <span>Built with React + Vite</span>
      </footer>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);

import { createElement, useEffect, useRef, useState } from "react";

/* ---------------- Icons (inline, dependency-free) ---------------- */

const icon = (path, extra) => (props) => (
  <svg
    width={props.size || 18}
    height={props.size || 18}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={props.className}
  >
    {path}
    {extra}
  </svg>
);

const BadgeIcon = icon(
  <>
    <circle cx="12" cy="8" r="5.2" />
    <path d="M8.2 12.6L7 21l5-2.4 5 2.4-1.2-8.4" />
  </>
);
const CodeIcon = icon(
  <>
    <path d="M8 6l-5.5 6L8 18" />
    <path d="M16 6l5.5 6L16 18" />
  </>
);
const DbIcon = icon(
  <>
    <ellipse cx="12" cy="5.5" rx="7.5" ry="3" />
    <path d="M4.5 5.5V18c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V5.5" />
    <path d="M4.5 11.8c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3" />
  </>
);
const CloudIcon = icon(
  <path d="M7 18a4.5 4.5 0 0 1-.7-8.9A5.5 5.5 0 0 1 17 8a4 4 0 0 1-.6 8H7z" />
);
const GlobeIcon = icon(
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c2.5 2.6 3.8 6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-6-3.8-9s1.3-6.4 3.8-9z" />
  </>
);
const BriefIcon = icon(
  <>
    <rect x="3" y="7.5" width="18" height="12" rx="2" />
    <path d="M8 7.5V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1.5" />
    <path d="M3 12.5h18" />
  </>
);
const ArrowUpRight = icon(<path d="M7 17L17 7M9 7h8v8" />);
const GithubIcon = icon(
  <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.36 1.09 2.94.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.1.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.4 9.4 0 0 1 5 0c1.91-1.3 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.69 0 3.85-2.34 4.7-4.57 4.94.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2z" />
);
const LinkedinIcon = icon(
  <>
    <rect x="3" y="3" width="18" height="18" rx="2.5" />
    <path d="M7.5 10v6.5M7.5 7.2v.1M11.5 16.5V13c0-1.4.9-2.4 2.2-2.4 1.3 0 2 .9 2 2.3v3.6" />
  </>
);
const PhoneIcon = icon(
  <path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1.1-.2 1.1.4 2.4.6 3.6.6.6 0 1 .4 1 1v3.4c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.4c.6 0 1 .4 1 1 0 1.2.2 2.5.6 3.6.1.4 0 .8-.2 1.1L6.6 10.8z" />
);
const ExternalIcon = icon(
  <>
    <path d="M14 4h6v6" />
    <path d="M20 4L10 14" />
    <path d="M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5" />
  </>
);

/* ---------------- Data ---------------- */

const SERVICES = [
  {
    icon: GlobeIcon,
    title: "Full-stack web apps",
    desc: "From a thoughtful interface to the database behind it. I build complete web applications with React, Next.js, and Node.js.",
    stack: "React / Next.js / Node.js",
  },
  {
    icon: PhoneIcon,
    title: "Mobile experiences",
    desc: "Connected mobile applications for iOS and Android, built with React Native and Expo on a shared REST API.",
    stack: "React Native / Expo",
  },
  {
    icon: BriefIcon,
    title: "E-commerce platforms",
    desc: "Product catalogs, shopping carts, orders, and admin spaces. Everything a business needs to sell and manage online.",
    stack: "MERN / Commerce / Admin",
  },
  {
    icon: CloudIcon,
    title: "APIs & deployment",
    desc: "REST APIs, authentication, and role-based access. Shipped with Docker, CI/CD, and modern cloud tools.",
    stack: "REST / Docker / Linux",
  },
];

const TOOLKIT = ["React", "Next.js", "Node.js", "React Native", "MongoDB", "TypeScript"];

const EXPERIENCE = [
  {
    period: "2026 — Present",
    tag: "Full-Stack",
    role: "Full-Stack Developer",
    org: "Association Tamaguit",
    project: "Tirjet (tirjet.com) · Tunis, Tunisia",
    points: [
      "Designed and developed Tirjet, a full-stack e-commerce platform promoting Amazigh artisanal heritage in Tunisia.",
      "Implemented multi-role architecture supporting visitors, artisans, and administrators.",
      "Built secure authentication and authorization using NextAuth.js.",
      "Integrated Cloudinary for image management and deployed on Vercel.",
      "Enhanced UX with responsive design and Framer Motion animations.",
    ],
  },
  {
    period: "2024",
    tag: "Personal",
    role: "Full-Stack Developer",
    org: "Personal Project",
    project: "ES Clothing Store · esseket.duckdns.org",
    points: [
      "Developed a complete e-commerce platform using React.js, Node.js, Express.js, and MongoDB.",
      "Implemented authentication, product management, shopping cart and order processing.",
      "Built RESTful APIs and optimized database operations for improved performance.",
    ],
  },
  {
    period: "Internship",
    tag: "Internship",
    role: "Full-Stack Developer Intern",
    org: "Tunisie Telecom",
    project: "Ticketing Support System · Tunis, Tunisia",
    points: [
      "Developed a ticketing support system to streamline customer request management.",
      "Built an admin dashboard for real-time ticket monitoring and resolution.",
      "Improved communication workflows between technical teams and customers.",
    ],
  },
];

const PROJECTS = [
  {
    category: "CULTURAL MARKETPLACE",
    title: "Tirjet",
    desc: "Full-stack e-commerce platform promoting Amazigh artisanal heritage with multi-role architecture.",
    tags: ["Next.js", "Node.js", "MongoDB", "Cloudinary"],
  },
  {
    category: "E-COMMERCE",
    title: "ES Clothing Store",
    desc: "Complete online store with authentication, cart, orders, and admin management.",
    tags: ["React.js", "Express.js", "MongoDB", "Bootstrap"],
  },
  {
    category: "ENTERPRISE TOOL",
    title: "Ticketing System",
    desc: "Real-time support ticket dashboard built during internship at Tunisie Telecom.",
    tags: ["React.js", "Node.js", "MongoDB"],
  },
];

const SKILLS = [
  {
    icon: CodeIcon,
    title: "Frontend",
    items: ["JavaScript (ES6+)", "TypeScript", "React.js", "Next.js", "HTML5", "CSS3", "Tailwind CSS", "Framer Motion", "Bootstrap"],
  },
  {
    icon: PhoneIcon,
    title: "Mobile",
    items: ["React Native", "Expo", "Expo Router"],
  },
  {
    icon: DbIcon,
    title: "Backend & data",
    items: ["Node.js", "Express.js", "REST APIs", "NextAuth.js", "JWT", "MongoDB", "PostgreSQL", "Prisma", "SQL"],
  },
  {
    icon: CloudIcon,
    title: "Deployment & tools",
    items: ["Docker", "Linux", "VPS", "CI/CD", "Vercel", "Cloudinary", "Git", "Postman", "AWS basics"],
  },
];

const LANGUAGES = [
  { name: "Arabic", level: "Native" },
  { name: "English", level: "Professional" },
  { name: "French", level: "Professional" },
  { name: "Spanish", level: "Basic" },
];

/* ---------------- Reveal-on-scroll hook ---------------- */

function useReveal(options) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-visible");
          observer.unobserve(el);
        }
      },
      { threshold: 0.15, ...options }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [options]);
  return ref;
}

function Reveal({ stagger = false, className = "", children, ...rest }) {
  const ref = useReveal();
  const base = stagger ? "reveal-stagger" : "reveal";
  return (
    <div ref={ref} className={`${base} ${className}`.trim()} {...rest}>
      {children}
    </div>
  );
}

function HeroArtwork() {
  const [isPaused, setIsPaused] = useState(true);

  const surface =
    "M174 199 L311 157 Q330 151 348 161 L458 225 Q480 238 459 248 L294 307 Q270 316 252 301 L165 224 Q146 208 174 199 Z";

  return (
    <div className="hero-art">
      <svg
        className="artwork-canvas"
        viewBox="0 0 638 529"
        role="img"
        aria-label="Blue layered stack. Think. Build. Refine."
      >
        <defs>
          <linearGradient id="layer-fill" x1="0" y1="0" x2="1" y2="0.5">
            <stop offset="0" stopColor="var(--stack-light)" />
            <stop offset="0.48" stopColor="var(--stack-blue)" />
            <stop offset="1" stopColor="var(--stack-dark)" />
          </linearGradient>

          <linearGradient id="inset-fill" x1="0" y1="0.8" x2="1" y2="0.2">
            <stop offset="0" stopColor="var(--stack-inset-dark)" />
            <stop offset="1" stopColor="var(--stack-inset-blue)" />
          </linearGradient>

          <filter
            id="stack-shadow"
            x="-40%"
            y="-40%"
            width="190%"
            height="200%"
          >
            <feDropShadow
              dx="9"
              dy="15"
              stdDeviation="12"
              floodColor="var(--stack-shadow)"
              floodOpacity="0.27"
            />
          </filter>
        </defs>

        <g className="hero-orbits" fill="none">
          <circle cx="308" cy="265" r="197" />
          <circle cx="308" cy="265" r="146" />
        </g>

        <g className="location-label">
          <circle cx="438.5" cy="7.5" r="2.5" />
          <text x="449" y="9">BASED IN TUNIS, TUNISIA</text>
        </g>

        <g className="hero-sparks" aria-hidden="true">
          <text x="65" y="114">+</text>
          <text x="563" y="434">+</text>
        </g>

        <g
          className={`hero-stack${isPaused ? " is-paused" : ""}`}
          filter="url(#stack-shadow)"
        >
          {[6, 5, 4, 3, 2, 1, 0].map((layer) => (
            <g key={layer} transform={`translate(0 ${layer * 20.5})`}>
              <path
                d={surface}
                transform="translate(0 4)"
                className="layer-edge"
              />
              <path
                d={surface}
                fill="url(#layer-fill)"
                className={
                  layer === 0
                    ? "layer-surface top-surface"
                    : "layer-surface"
                }
              />
            </g>
          ))}

          <path
            className="stack-inset"
            fill="url(#inset-fill)"
            d="M219 207 L309 179 Q323 173 335 181 L401 224 Q411 231 400 235 L292 273 Q279 278 269 269 L215 223 Q204 213 219 207 Z"
          />
        </g>

        <text
          className="hero-art-coordinates"
          transform="translate(580 276) rotate(90)"
        >
          36.8065° N / 10.1815° E
        </text>

        <text className="hero-art-caption" x="252" y="474">
          THINK. BUILD. REFINE.
        </text>

        <g className="hero-art-note" transform="rotate(-7 510 474)">
          <text className="hero-art-note-arrow" x="458" y="474">↗</text>
          <text x="478" y="473">Made to connect.</text>
          <text x="479" y="491">Built to last.</text>
        </g>
      </svg>

      <button
        type="button"
        className="hero-art-control"
        aria-label={
          isPaused ? "Resume stack animation" : "Pause stack animation"
        }
        aria-pressed={isPaused}
        onClick={() => setIsPaused((paused) => !paused)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          {isPaused ? (
            <path d="M8 5v14l11-7z" />
          ) : (
            <path d="M9 6v12M15 6v12" />
          )}
        </svg>
      </button>
    </div>
  );
}

/* ---------------- Page ---------------- */

export default function Home() {
  return (
    <>
      <main id="home" className="portfolio-main">
        {/* HERO */}
        <section className="hero">
          <div className="container hero-meta">
            <span className="hero-meta-role">
              <span className="hero-meta-rule"></span>
              FULL-STACK &amp; MOBILE DEVELOPER
            </span>
            <span className="hero-meta-location">
              <span className="hero-meta-dot"></span>
              BASED IN TUNIS, TUNISIA
            </span>
          </div>
          <div className="container hero-grid">
            <div>
              <p className="hero-greeting">Hello, I’m Mohamed Melek.</p>
              <h1 className="hero-title">
                Ideas into
                <br />
                interfaces.
                <br />
                <em className="grad">And beyond.</em>
              </h1>
              <p className="hero-sub">
                I build complete digital experiences — from the first pixel to the final deployment.
              </p>
              <div className="hero-cta">
                <a
                  href="#projects"
                  className="btn btn-primary"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Explore my work <ArrowUpRight size={17} />
                </a>
                <a
                  href="#contact"
                  className="btn btn-ghost"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  What I can do <ArrowUpRight size={17} />
                </a>
              </div>

            </div>
            <HeroArtwork />
          </div>
        </section>

        <section className="tool-marquee" aria-label="Technology toolkit">
          <div className="tool-marquee-top">
            <span>WEB. MOBILE. EVERYTHING IN BETWEEN.</span>
            <a href="#about">SCROLL TO DISCOVER <span aria-hidden="true">↓</span></a>
          </div>
          <div className="tool-marquee-content">
            <span className="tool-marquee-label">MY EVERYDAY TOOLKIT</span>
            <div className="tool-marquee-window">
              <div className="tool-marquee-track">
                {[0, 1].map((copy) => (
                  <div className="tool-marquee-set" key={copy} aria-hidden={copy === 1}>
                    {TOOLKIT.map((tool) => (
                      <span className="tool-marquee-item" key={tool}>
                        {tool}<span aria-hidden="true">✳</span>
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="section">
          <div className="container">
            <Reveal className="section-head">
              <span className="file-tag">01 / ABOUT ME</span>
              <h2>Not just code.<br /><em>Real capabilities.</em></h2>
            </Reveal>

            <Reveal>
              <p className="about-copy">
                Motivated Full-Stack Web Developer specializing in the <b>MERN Stack</b>{" "}
                (MongoDB, Express.js, React.js, Node.js) and <b>Next.js</b>. Experienced in
                developing modern, responsive web applications, e-commerce platforms, and
                enterprise systems. Passionate about creating scalable solutions and
                continuously improving my craft.
              </p>
            </Reveal>

          </div>
        </section>

        <section className="services-strip" aria-label="What I do">
          {SERVICES.map((service, index) => (
            <article className="service-item" key={service.title}>
              <div className="service-top">
                {createElement(service.icon)}
                <span>{String(index + 1).padStart(2, "0")}</span>
              </div>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
              <span className="service-stack">{service.stack}</span>
            </article>
          ))}
        </section>

        {/* PROJECTS */}
        <section id="projects" className="section">
          <div className="container">
            <Reveal className="section-head">
              <span className="file-tag">02 / SELECTED WORK</span>
              <h2>Built with purpose.<br /><em>Made for people.</em></h2>
              <span className="rule"></span>
            </Reveal>

            <Reveal stagger className="projects-grid">
              {PROJECTS.map((project, index) => (
                <div className="project-card" key={project.title}>
                  <div className={`project-art project-art-${index + 1}`} aria-hidden="true">
                    <span className="project-art-mark">{index === 0 ? "tirjet" : index === 1 ? "ES" : "SUPPORT"}</span>
                    <span className="project-art-caption">{index === 0 ? "ARTISANS. STORIES. HERITAGE." : index === 1 ? "EVERYDAY. ELEVATED." : "EVERY REQUEST. A CLEAR RESOLUTION."}</span>
                    {index === 2 && <span className="project-art-progress"></span>}
                  </div>
                  <div className="project-details">
                    <div className="project-top">
                      <div className="project-icon">
                        <BriefIcon />
                      </div>
                      <div className="project-link">
                        <ArrowUpRight size={15} />
                      </div>
                    </div>
                    <div className="project-category">{project.category}</div>
                    <h3>{project.title}</h3>
                    <p>{project.desc}</p>
                    <div className="tag-row">
                      {project.tags.map((tag) => (
                        <span className="tag" key={tag}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </Reveal>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="section alt">
          <div className="container">
            <Reveal className="section-head">
              <span className="file-tag">03 / EXPERIENCE</span>
              <h2>Hands-on work.<br /><em>End-to-end thinking.</em></h2>
              <span className="rule"></span>
            </Reveal>

            <div className="timeline">
              {EXPERIENCE.map((job) => (
                <Reveal className="timeline-item" key={job.role + job.period}>
                  <div className="timeline-head">
                    <span className="timeline-period">{job.period}</span>
                    <span className="timeline-tag">{job.tag}</span>
                  </div>
                  <h3 className="timeline-role">{job.role}</h3>
                  <p className="timeline-org">
                    <b>{job.org}</b>
                  </p>
                  <p className="timeline-project">{job.project}</p>
                  <ul className="timeline-list">
                    {job.points.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="section alt">
          <div className="container">
            <Reveal className="section-head">
              <span className="file-tag">04 / SKILLS &amp; LEARNING</span>
              <h2>The tools behind<br /><em>the possibilities.</em></h2>
              <span className="rule"></span>
            </Reveal>

            <Reveal stagger className="skills-grid">
              {SKILLS.map((skill) => (
                <div className="skill-card" key={skill.title}>
                  <div className="skill-card-head">
                    <div className="icon-wrap">
                      {createElement(skill.icon)}
                    </div>
                    <h3>{skill.title}</h3>
                  </div>
                  <div className="pill-row">
                    {skill.items.map((item) => (
                      <span className="pill" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </Reveal>

            <div className="secondary-grid">
              <Reveal className="skill-card">
                <div className="cert-item">
                  <span className="cert-label">CERTIFICATION</span>
                  <h4>Full-Stack Web Developer</h4>
                  <p>GOMYCODE — April 2025</p>
                </div>
              </Reveal>

              <Reveal className="skill-card language-card">
                <div className="language-item">
                  <span className="language-label">LANGUAGES</span>
                  <h4>Ideas have no borders.</h4>
                  <p>
                    Arabic · English (B2) · French · Spanish
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="contact-section">
            <Reveal className="contact-panel">
              <div className="contact-panel-top">
                <span>HAVE SOMETHING IN MIND?</span>
                <span>TUNIS, TUNISIA ↗</span>
              </div>
              <div className="contact-title-wrap">
                <h3>Let&apos;s make<br />it happen.</h3>
                <ArrowUpRight className="contact-arrow" size={76} />
              </div>
              <div className="contact-cta">
                <a className="btn btn-primary" href="mailto:meleksaket2003@gmail.com">
                  <MailIconWrap />
                  meleksaket2003@gmail.com
                </a>
                <a className="btn btn-ghost" href="tel:+21699993286">
                  <PhoneIcon size={16} />
                  +216 99 993 286
                </a>
              </div>
              <div className="contact-social">
                <a href="https://github.com/" target="_blank" rel="noreferrer">
                  <GithubIcon size={16} /> GitHub
                </a>
                <a href="https://linkedin.com/" target="_blank" rel="noreferrer">
                  <LinkedinIcon size={16} /> LinkedIn
                </a>
                <a href="#home">
                  <ExternalIcon size={16} /> Portfolio
                </a>
                <span className="contact-signoff">From your idea. To something real.</span>
              </div>
            </Reveal>
        </section>

        <footer className="site-footer">
          <span>Thoughtfully built. Always evolving.</span>
          <a href="#home">BACK TO TOP ↗</a>
        </footer>
      </main>
    </>
  );
}

function MailIconWrap(props) {
  return (
    <svg width={props.size || 18} height={props.size || 18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  );
}
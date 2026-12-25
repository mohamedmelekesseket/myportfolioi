import { createElement, useEffect, useRef, useState, createContext, useContext } from "react";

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
  <>
    <rect x="5" y="2" width="14" height="20" rx="2.5" ry="2.5" />
    <path d="M12 18h.01" />
    <path d="M8 2v2" />
    <path d="M16 2v2" />
  </>
);
const ExternalIcon = icon(
  <>
    <path d="M14 4h6v6" />
    <path d="M20 4L10 14" />
    <path d="M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5" />
  </>
);

/* ---------------- Language Context ---------------- */

const LanguageContext = createContext();

const translations = {
  en: {
    hero: {
      role: "FULL-STACK & MOBILE DEVELOPER",
      location: "BASED IN TUNIS, TUNISIA",
      greeting: "{t('hero.greeting')}",
      title: "Ideas into interfaces.",
      titleAccent: "And beyond.",
      subtitle: "I create complete digital experiences — from the first pixel to final deployment.",
      exploreWork: "Explore my work",
      whatICanDo: "What I can do",
      toolkit: "MY DAILY TOOLKIT",
      scrollDiscover: "DISCOVER",
      webMobile: "WEB. MOBILE. EVERYTHING IN BETWEEN."
    },
    services: {
      webApps: {
        title: "Full-stack web apps",
        desc: "From a thoughtful interface to the database behind it. I build complete web applications with React, Next.js, and Node.js.",
        stack: "React / Next.js / Node.js"
      },
      mobile: {
        title: "Mobile experiences",
        desc: "Connected mobile applications for iOS and Android, built with React Native and Expo on a shared REST API.",
        stack: "React Native / Expo"
      },
      ecommerce: {
        title: "E-commerce platforms",
        desc: "Product catalogs, shopping carts, orders, and admin spaces. Everything a business needs to sell and manage online.",
        stack: "MERN / Commerce / Admin"
      },
      apis: {
        title: "APIs & deployment",
        desc: "REST APIs, authentication, and role-based access. Shipped with Docker, CI/CD, and modern cloud tools.",
        stack: "REST / Docker / Linux"
      }
    },
    contact: {
      title: "HAVE SOMETHING IN MIND?",
      location: "TUNIS, TUNISIA ↗",
      mainTitle: "Let's make it happen.",
      email: "meleksaket2003@gmail.com",
      phone: "+216 99 993 286",
      github: "GitHub",
      linkedin: "LinkedIn",
      portfolio: "Portfolio",
      signoff: "From your idea. To something real."
    },
    footer: {
      text: "Thoughtfully built. Always evolving.",
      backToTop: "BACK TO TOP ↗"
    },
    langModal: {
      title: "Choose <span>Language</span>",
      subtitle: "Select your preferred language",
      english: "English",
      french: "Français"
    },
    nav: {
      about: "About",
      projects: "Work",
      experience: "Experience",
      skills: "Skills",
      contact: "Let's talk"
    },
    about: {
      tag: "01 / ABOUT ME",
      title: "Not just code.",
      subtitle: "Real capabilities.",
      description: "Motivated Full-Stack Web Developer specializing in the MERN Stack (MongoDB, Express.js, React.js, Node.js) and Next.js. Experienced in developing modern, responsive web applications, e-commerce platforms, and enterprise systems. Passionate about creating scalable solutions and continuously improving my craft."
    },
    projects: {
      tag: "02 / SELECTED WORK",
      title: "Built with purpose.",
      subtitle: "Made for people.",
      tirjetCaption: "ARTISANS. STORIES. HERITAGE.",
      esCaption: "EVERYDAY. ELEVATED.",
      supportCaption: "EVERY REQUEST. A CLEAR RESOLUTION."
    },
    experience: {
      tag: "03 / EXPERIENCE",
      title: "Hands-on work.",
      subtitle: "End-to-end thinking."
    },
    skills: {
      tag: "04 / SKILLS & LEARNING",
      title: "The tools behind",
      subtitle: "the possibilities.",
      certification: "CERTIFICATION",
      certificationTitle: "Full-Stack Web Developer",
      certificationOrg: "GOMYCODE — April 2025",
      languagesLabel: "LANGUAGES",
      languagesTitle: "Ideas have no borders.",
      languagesText: "Arabic · English (B2) · French · Spanish"
    }
  },
  fr: {
    hero: {
      role: "DÉVELOPPEUR FULL-STACK & MOBILE",
      location: "BASE À TUNIS, TUNISIE",
      greeting: "{t('hero.greeting')}",
      title: "Des idées en interfaces.",
      titleAccent: "Et au-delà.",
      subtitle: "Je crée des expériences numériques complètes — du premier pixel au déploiement final.",
      exploreWork: "Explorer mon travail",
      whatICanDo: "Ce que je peux faire",
      toolkit: "MON QUOTIDIEN",
      scrollDiscover: "DÉCOUVRIR",
      webMobile: "WEB. MOBILE. TOUT CE QUI EST ENTRE."
    },
    services: {
      webApps: {
        title: "Applications web full-stack",
        desc: "De l'interface réfléchie à la base de données qui la soutient. Je crée des applications web complètes avec React, Next.js et Node.js.",
        stack: "React / Next.js / Node.js"
      },
      mobile: {
        title: "Expériences mobiles",
        desc: "Applications mobiles connectées pour iOS et Android, construites avec React Native et Expo sur une API REST partagée.",
        stack: "React Native / Expo"
      },
      ecommerce: {
        title: "Plateformes e-commerce",
        desc: "Catalogues de produits, paniers d'achat, commandes et espaces d'administration. Tout ce dont une entreprise a besoin pour vendre et gérer en ligne.",
        stack: "MERN / Commerce / Admin"
      },
      apis: {
        title: "APIs & déploiement",
        desc: "APIs REST, authentification et accès basé sur les rôles. Livré avec Docker, CI/CD et outils cloud modernes.",
        stack: "REST / Docker / Linux"
      }
    },
    contact: {
      title: "QUELQUE CHOSE EN TÊTE?",
      location: "TUNIS, TUNISIE ↗",
      mainTitle: "Faisons-le.",
      email: "meleksaket2003@gmail.com",
      phone: "+216 99 993 286",
      github: "GitHub",
      linkedin: "LinkedIn",
      portfolio: "Portfolio",
      signoff: "De votre idée. À quelque chose de réel."
    },
    footer: {
      text: "Construit avec soin. Toujours en évolution.",
      backToTop: "RETOUR EN HAUT ↗"
    },
    langModal: {
      title: "Choisir la <span>langue</span>",
      subtitle: "Sélectionnez votre langue préférée",
      english: "Anglais",
      french: "Français"
    },
    nav: {
      about: "À propos",
      projects: "Travail",
      experience: "Expérience",
      skills: "Compétences",
      contact: "Parlons"
    },
    about: {
      tag: "01 / À PROPOS DE MOI",
      title: "Pas seulement du code.",
      subtitle: "De vraies capacités.",
      description: "Développeur Web Full-Stack motivé spécialisé dans la stack MERN (MongoDB, Express.js, React.js, Node.js) et Next.js. Expérimenté dans le développement d'applications web modernes et réactives, de plateformes e-commerce et de systèmes d'entreprise. Passionné par la création de solutions évolutives et l'amélioration continue de mon métier."
    },
    projects: {
      tag: "02 / TRAVAUX SÉLECTIONNÉS",
      title: "Construit avec un but.",
      subtitle: "Fait pour les gens.",
      tirjetCaption: "ARTISANS. HISTOIRES. PATRIMOINE.",
      esCaption: "QUOTIDIEN. ÉLEVÉ.",
      supportCaption: "CHAQUE DEMANDE. UNE RÉSOLUTION CLAIRE."
    },
    experience: {
      tag: "03 / EXPÉRIENCE",
      title: "Travail pratique.",
      subtitle: "Pensée de bout en bout."
    },
    skills: {
      tag: "04 / COMPÉTENCES & APPRENTISSAGE",
      title: "Les outils derrière",
      subtitle: "les possibilités.",
      certification: "CERTIFICATION",
      certificationTitle: "Développeur Web Full-Stack",
      certificationOrg: "GOMYCODE — Avril 2025",
      languagesLabel: "LANGUES",
      languagesTitle: "Les idées n'ont pas de frontières.",
      languagesText: "Arabe · Anglais (B2) · Français · Espagnol"
    }
  }
};

function LanguageProvider({ children }) {
  const [language, setLanguage] = useState('en');
  const [showModal, setShowModal] = useState(false);
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    return savedTheme || 'light';
  });

  const t = (key) => {
    const keys = key.split('.');
    let value = translations[language];
    for (const k of keys) {
      value = value?.[k];
    }
    return value || key;
  };

  const selectLanguage = (lang) => {
    setLanguage(lang);
    setShowModal(false);
  };

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, showModal, setShowModal, selectLanguage, theme, toggleTheme }}>
      {children}
    </LanguageContext.Provider>
  );
}

function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}

export { LanguageProvider, useLanguage };

/* ---------------- Data ---------------- */

const getServices = (t) => [
  {
    icon: GlobeIcon,
    title: t('services.webApps.title'),
    desc: t('services.webApps.desc'),
    stack: t('services.webApps.stack'),
  },
  {
    icon: PhoneIcon,
    title: t('services.mobile.title'),
    desc: t('services.mobile.desc'),
    stack: t('services.mobile.stack'),
  },
  {
    icon: BriefIcon,
    title: t('services.ecommerce.title'),
    desc: t('services.ecommerce.desc'),
    stack: t('services.ecommerce.stack'),
  },
  {
    icon: CloudIcon,
    title: t('services.apis.title'),
    desc: t('services.apis.desc'),
    stack: t('services.apis.stack'),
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
  const { t } = useLanguage();

  return (
    <>
      <main id="home" className="portfolio-main">
        {/* HERO */}
        <section className="hero">
          <div className="container hero-meta">
            <span className="hero-meta-role">
              <span className="hero-meta-rule"></span>
              {t('hero.role')}
            </span>
            <span className="hero-meta-location">
              <span className="hero-meta-dot"></span>
              {t('hero.location')}
            </span>
          </div>
          <div className="container hero-grid">
            <div>
              <p className="hero-greeting">Hello, I’m Mohamed Melek.</p>
              <h1 className="hero-title">
                {t('hero.title')}
                <br />
                <em className="grad">{t('hero.titleAccent')}</em>
              </h1>
              <p className="hero-sub">
                {t('hero.subtitle')}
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
                  {t('hero.exploreWork')} <ArrowUpRight size={17} />
                </a>
                <a
                  href="#contact"
                  className="btn btn-ghost"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  {t('hero.whatICanDo')} <ArrowUpRight size={17} />
                </a>
              </div>

            </div>
            <HeroArtwork />
          </div>
        </section>

        <section className="tool-marquee" aria-label="Technology toolkit">
          <div className="tool-marquee-top">
            <span>{t('hero.webMobile')}</span>
            <a href="#about">{t('hero.scrollDiscover')} <span aria-hidden="true">↓</span></a>
          </div>
          <div className="tool-marquee-content">
            <span className="tool-marquee-label">{t('hero.toolkit')}</span>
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
              <span className="file-tag">{t('about.tag')}</span>
              <h2>{t('about.title')}<br /><em>{t('about.subtitle')}</em></h2>
            </Reveal>

            <Reveal>
              <p className="about-copy">
                {t('about.description')}
              </p>
            </Reveal>

          </div>
        </section>

        <section className="services-strip" aria-label="What I do">
          {getServices(t).map((service, index) => (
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
              <span className="file-tag">{t('projects.tag')}</span>
              <h2>{t('projects.title')}<br /><em>{t('projects.subtitle')}</em></h2>
              <span className="rule"></span>
            </Reveal>

            <Reveal stagger className="projects-grid">
              {PROJECTS.map((project, index) => (
                <div className="project-card" key={project.title}>
                  <div className={`project-art project-art-${index + 1}`} aria-hidden="true">
                    <span className="project-art-mark">{index === 0 ? "tirjet" : index === 1 ? "ES" : "SUPPORT"}</span>
                    <span className="project-art-caption">{index === 0 ? t('projects.tirjetCaption') : index === 1 ? t('projects.esCaption') : t('projects.supportCaption')}</span>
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
              <span className="file-tag">{t('experience.tag')}</span>
              <h2>{t('experience.title')}<br /><em>{t('experience.subtitle')}</em></h2>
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
              <span className="file-tag">{t('skills.tag')}</span>
              <h2>{t('skills.title')}<br /><em>{t('skills.subtitle')}</em></h2>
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
                  <span className="cert-label">{t('skills.certification')}</span>
                  <h4>{t('skills.certificationTitle')}</h4>
                  <p>{t('skills.certificationOrg')}</p>
                </div>
              </Reveal>

              <Reveal className="skill-card language-card">
                <div className="language-item">
                  <span className="language-label">{t('skills.languagesLabel')}</span>
                  <h4>{t('skills.languagesTitle')}</h4>
                  <p>
                    {t('skills.languagesText')}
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
                <span>{t('contact.title')}</span>
                <span>{t('contact.location')}</span>
              </div>
              <div className="contact-title-wrap">
                <h3>{t('contact.mainTitle')}</h3>
                <ArrowUpRight className="contact-arrow" size={76} />
              </div>
              <div className="contact-cta">
                <a className="btn btn-primary" href="mailto:meleksaket2003@gmail.com">
                  <MailIconWrap />
                  {t('contact.email')}
                </a>
                <a className="btn btn-ghost" href="tel:+21699993286">
                  <PhoneIcon size={16} />
                  {t('contact.phone')}
                </a>
              </div>
              <div className="contact-social">
                <a href="https://github.com/" target="_blank" rel="noreferrer">
                  <GithubIcon size={16} /> {t('contact.github')}
                </a>
                <a href="https://linkedin.com/" target="_blank" rel="noreferrer">
                  <LinkedinIcon size={16} /> {t('contact.linkedin')}
                </a>
                <a href="#home">
                  <ExternalIcon size={16} /> {t('contact.portfolio')}
                </a>
                <span className="contact-signoff">{t('contact.signoff')}</span>
              </div>
            </Reveal>
        </section>

        <footer className="site-footer">
          <span>{t('footer.text')}</span>
          <a href="#home">{t('footer.backToTop')}</a>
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
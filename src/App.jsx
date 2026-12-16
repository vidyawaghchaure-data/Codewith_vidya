import { useEffect, useRef, useState } from "react";
import "./index.css";
import "./enhance.css";
import Scrapbook from "./Scrapbook.jsx";

const techList = [
  "Python", "React", "Flask", "SQL", "MySQL", "Power BI",
  "Computer Vision", "NLP", "OCR", "Data Analytics", "JavaScript", "Vite",
];

function Count({ to }) {
  const ref = useRef(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min((now - start) / 1400, 1);
        setValue(Math.round(to * (1 - Math.pow(1 - t, 3))));
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [to]);

  return <span ref={ref}>{String(value).padStart(2, "0")}</span>;
}

/* =========================================================
   PROJECT DATA
========================================================= */

const projects = [
  {
    id: "01",
    title: "PixelProof",
    accent: "AI",
    category: "AI / COMPUTER VISION",
    description:
      "An AI-powered visual intelligence system designed to detect AI-generated and manipulated imagery with clear, human-readable results.",
    tech: ["Python", "Flask", "AI", "Computer Vision"],
    visual: "pixelproof",
  },
  {
    id: "02",
    title: "Business",
    accent: "Dashboard",
    category: "ANALYTICS / POWER BI",
    description:
      "A business analytics dashboard that transforms raw operational data into clear visual insights, trends and decision-ready metrics.",
    tech: ["Power BI", "SQL", "Analytics"],
    visual: "dashboard",
  },
  {
    id: "03",
    title: "AI Resume",
    accent: "Analyzer",
    category: "AI / FULL STACK",
    description:
      "An intelligent resume analysis platform that extracts information and provides structured insights to help candidates improve their profiles.",
    tech: ["Python", "Flask", "AI", "NLP"],
    visual: "resume",
  },
  {
    id: "04",
    title: "Customer",
    accent: "Churn",
    category: "DATA / FLASK / MYSQL",
    description:
      "A customer churn analysis system combining data exploration, predictive insights and a practical interface for understanding customer behavior.",
    tech: ["Python", "MySQL", "Flask", "Data"],
    visual: "churn",
  },
  {
    id: "05",
    title: "AI SQL",
    accent: "Assistant",
    category: "AI / SQL / DATABASE",
    description:
      "An AI-assisted database interface that helps convert natural language questions into useful SQL queries and database insights.",
    tech: ["Python", "SQL", "AI", "MySQL"],
    visual: "sql",
  },
  {
    id: "06",
    title: "MedGuard",
    accent: "AI",
    category: "AI / OCR / MYSQL",
    description:
      "A healthcare-focused digital system concept combining OCR, structured medical information and intelligent verification workflows.",
    tech: ["Python", "OCR", "Flask", "MySQL"],
    visual: "medguard",
  },
  {
    id: "07",
    title: "Expense",
    accent: "Tracker",
    category: "PYTHON / DATA",
    description:
      "A lightweight expense tracking application built around practical data handling, categorization and visual financial summaries.",
    tech: ["Python", "CSV", "Data"],
    visual: "expense",
  },
  {
    id: "08",
    title: "Tech",
    accent: "Builders",
    category: "REACT / FULL STACK",
    description:
      "A collaborative technology platform designed to present digital solutions, development services and project work through a modern interface.",
    tech: ["React", "Vite", "JavaScript", "CSS"],
    visual: "tech",
  },
];

/* =========================================================
   SERVICES
========================================================= */

const services = [
  {
    id: "01",
    title: "Web Development",
    description:
      "Modern, responsive and motion-rich websites designed around clarity, usability and strong visual identity.",
  },
  {
    id: "02",
    title: "Data & Analytics",
    description:
      "Turning structured and unstructured data into dashboards, insights and useful decision-making systems.",
  },
  {
    id: "03",
    title: "AI Projects",
    description:
      "Practical AI-powered applications combining intelligent workflows with usable interfaces.",
  },
  {
    id: "04",
    title: "Database Systems",
    description:
      "Reliable database-driven applications using SQL, MySQL and clean data management practices.",
  },
];

/* =========================================================
   PROJECT VISUAL
========================================================= */

function ProjectVisual({ type, index }) {
  if (type === "pixelproof") {
    return (
      <div className="project-visual visual-pixelproof">
        <span className="art-index">{index}</span>

        <div className="visual-noise" />
        <div className="scan-line" />

        <div className="face-frame">
          <span className="corner" />
          <span className="corner" />
          <span className="corner" />
          <span className="corner" />
        </div>

        <div className="face-shape" />

        <div className="visual-status">
          ANALYSIS / COMPLETE
        </div>

        <div className="visual-percentage">
          98.4%
        </div>
      </div>
    );
  }

  if (type === "dashboard") {
    return (
      <div className="project-visual visual-dashboard">
        <span className="art-index">{index}</span>

        <div className="visual-noise" />

        <div className="dash-top">
          <span>BUSINESS OVERVIEW</span>
          <span>2026</span>
        </div>

        <div className="dash-number">
          84.7K
        </div>

        <div className="bars">
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
      </div>
    );
  }

  if (type === "resume") {
    return (
      <div className="project-visual visual-resume">
        <span className="art-index">{index}</span>

        <div className="resume-card">
          <div className="resume-photo" />

          <div className="resume-lines">
            <span />
            <span />
            <span />
          </div>

          <div className="resume-score">
            92
          </div>

          <div className="resume-orb" />
        </div>
      </div>
    );
  }

  if (type === "churn") {
    return (
      <div className="project-visual visual-churn">
        <span className="art-index">{index}</span>

        <div className="churn-grid" />
        <div className="churn-wave" />

        <div className="churn-tag">
          CUSTOMER / BEHAVIOR
        </div>
      </div>
    );
  }

  if (type === "sql") {
    return (
      <div className="project-visual visual-sql">
        <span className="art-index">{index}</span>

        <div className="sql-window">
          <div className="sql-head">
            <span />
            <span />
            <span />
          </div>

          <div className="sql-code">
            <div>
              <span className="keyword">SELECT</span>{" "}
              customer_name,
            </div>

            <div>
              SUM(revenue)
            </div>

            <div>
              <span className="keyword">FROM</span>{" "}
              customers
            </div>

            <div>
              <span className="keyword">WHERE</span>{" "}
              active = 1
            </div>

            <div>
              <span className="keyword">GROUP BY</span>{" "}
              customer_name;
            </div>
          </div>
        </div>

        <div className="ai-chip">
          AI GENERATED
        </div>
      </div>
    );
  }

  if (type === "medguard") {
    return (
      <div className="project-visual visual-medguard">
        <span className="art-index">{index}</span>

        <div className="medical-card">
          <div className="medical-cross" />
          <div className="scan-circle" />

          <div className="ocr-label">
            OCR / VERIFIED
          </div>
        </div>
      </div>
    );
  }

  if (type === "expense") {
    return (
      <div className="project-visual visual-expense">
        <span className="art-index">{index}</span>

        <div className="expense-total">
          ₹24.8K
        </div>

        <div className="expense-ring" />

        <div className="expense-mini">
          <span />
          <span />
          <span />
        </div>
      </div>
    );
  }

  return (
    <div className="project-visual visual-tech">
      <span className="art-index">{index}</span>

      <div className="tech-window">
        <div className="tech-nav">
          <span />
          <span />
          <span />
        </div>

        <div className="tech-content">
          <h4>BUILD.</h4>

          <p>
            TURNING IDEAS INTO DIGITAL SOLUTIONS
          </p>
        </div>
      </div>

      <div className="tech-circle" />
    </div>
  );
}

/* =========================================================
   PROJECT CARD
========================================================= */

function ProjectCard({ project, index }) {
  const cardRef = useRef(null);

  useEffect(() => {
    const card = cardRef.current;

    if (!card) return;

    const handleMove = (event) => {
      const rect = card.getBoundingClientRect();

      const x =
        (event.clientX - rect.left) /
          rect.width -
        0.5;

      const y =
        (event.clientY - rect.top) /
          rect.height -
        0.5;

      card.style.transform = `
        perspective(1200px)
        rotateX(${-y * 5}deg)
        rotateY(${x * 5}deg)
      `;
    };

    const handleLeave = () => {
      card.style.transform = `
        perspective(1200px)
        rotateX(0deg)
        rotateY(0deg)
      `;
    };

    card.addEventListener(
      "mousemove",
      handleMove
    );

    card.addEventListener(
      "mouseleave",
      handleLeave
    );

    return () => {
      card.removeEventListener(
        "mousemove",
        handleMove
      );

      card.removeEventListener(
        "mouseleave",
        handleLeave
      );
    };
  }, []);

  return (
    <article
      className={`showcase-project ${
        index % 2 !== 0
          ? "reverse"
          : ""
      } reveal`}
    >
      <div className="project-info">
        <div className="project-number">
          {project.id}
        </div>

        <div className="project-category">
          {project.category}
        </div>

        <h3>
          {project.title}
          <br />
          <em>
            {project.accent}
          </em>
        </h3>

        <p>
          {project.description}
        </p>

        <div className="project-tech">
          {project.tech.map(
            (item) => (
              <span key={item}>
                {item}
              </span>
            )
          )}
        </div>

        <a
          href="#contact"
          className="project-link"
        >
          Discuss project
          <span>↗</span>
        </a>
      </div>

      <div className="project-art">
        <div
          ref={cardRef}
          className="project-visual-wrapper"
        >
          <ProjectVisual
            type={project.visual}
            index={project.id}
          />
        </div>
      </div>
    </article>
  );
}

/* =========================================================
   APP
========================================================= */

function App() {
  const [menuOpen, setMenuOpen] =
    useState(false);

  const [loaded, setLoaded] = useState(false);
  const progressRef = useRef(null);
  const heroRef = useRef(null);

  const cursorRef =
    useRef(null);

  const glowRef =
    useRef(null);

  /* =======================================================
     SCROLL REVEAL
  ======================================================= */

  useEffect(() => {
    const elements =
      document.querySelectorAll(
        ".reveal"
      );

    const observer =
      new IntersectionObserver(
        (entries) => {
          entries.forEach(
            (entry) => {
              if (
                entry.isIntersecting
              ) {
                entry.target.classList.add(
                  "visible"
                );

                observer.unobserve(
                  entry.target
                );
              }
            }
          );
        },
        {
          threshold: 0.08,
        }
      );

    elements.forEach(
      (element) =>
        observer.observe(element)
    );

    return () =>
      observer.disconnect();
  }, []);

  /* =======================================================
     CUSTOM CURSOR + GLOW
  ======================================================= */

  useEffect(() => {
    const cursor =
      cursorRef.current;

    const glow =
      glowRef.current;

    if (!cursor || !glow)
      return;

    const move = (event) => {
      cursor.style.transform =
        `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;

      glow.style.transform =
        `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
    };

    window.addEventListener(
      "mousemove",
      move
    );

    return () =>
      window.removeEventListener(
        "mousemove",
        move
      );
  }, []);

  /* =======================================================
     NAVIGATION
  ======================================================= */

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current)
        progressRef.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    };
    const onOver = (event) => {
      const cursor = cursorRef.current;
      if (cursor)
        cursor.classList.toggle("cursor-hover", !!event.target.closest("a, button"));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mouseover", onOver);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mouseover", onOver);
    };
  }, []);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero || window.matchMedia("(pointer: coarse)").matches) return;
    const move = (e) => {
      const r = hero.getBoundingClientRect();
      hero.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
      hero.style.setProperty("--my", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
    };
    hero.addEventListener("mousemove", move);
    return () => hero.removeEventListener("mousemove", move);
  }, []);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <div className="app">

      {/* ===================================================
          CURSOR
      =================================================== */}

      <div className={`loader ${loaded ? "done" : ""}`}>
        <div className="loader-text">
          <span>Code</span>WithVidya
        </div>
        <div className="loader-bar" />
      </div>

      <div ref={progressRef} className="scroll-progress" />

      <div
        ref={glowRef}
        className="cursor-glow"
      />

      <div
        ref={cursorRef}
        className="custom-cursor"
      />

      {/* ===================================================
          NAVBAR
      =================================================== */}

      <header className="navbar">

        <a
          href="#home"
          className="logo"
          onClick={closeMenu}
        >
          <span>Code</span>
          WithVidya
        </a>

        <nav
          className={`nav-links ${
            menuOpen
              ? "menu-open"
              : ""
          }`}
        >
          <a
            href="#home"
            onClick={closeMenu}
          >
            Home
          </a>

          <a
            href="#work"
            onClick={closeMenu}
          >
            Work
          </a>

          <a
            href="#services"
            onClick={closeMenu}
          >
            Services
          </a>

          <a
            href="#about"
            onClick={closeMenu}
          >
            About
          </a>

          <a
            href="#contact"
            onClick={closeMenu}
          >
            Contact
          </a>
        </nav>

        <a
          href="#contact"
          className="nav-cta"
        >
          Let's Talk
          <span>↗</span>
        </a>

        <button
          className={`menu-button ${
            menuOpen
              ? "active"
              : ""
          }`}
          onClick={() =>
            setMenuOpen(
              !menuOpen
            )
          }
          aria-label="Toggle menu"
        >
          <span />
          <span />
        </button>
      </header>

      {/* ===================================================
          HERO
      =================================================== */}

      <main>

        <section
          id="home"
          className="hero2"
          ref={heroRef}
        >
          <div className="hero2-bg" />

          <div className="hero2-script">Vidya's</div>

          <h1 className="hero2-word" aria-label="CodeWithVidya">
            {"CODEWITHVIDYA".split("").map((ch, i) => (
              <span key={i} style={{ animationDelay: `${1.5 + i * 0.05}s` }}>{ch}</span>
            ))}
          </h1>

          <div className="hero2-side">
            <span>WEB</span>
            <span>DATA</span>
            <span>AI</span>
          </div>

          <img className="hero2-cutout" src="/vidya-cutout.png" alt="Vidya" />

          {["Python", "SQL", "React", "Power BI", "AI / ML"].map((t, i) => (
            <div key={t} className={`hero2-chip chip-${i + 1}`}>{t}</div>
          ))}

          <div className="hero2-bottom">
            <p>
              Computer engineering student turning ideas into
              clean, fast and thoughtful digital products.
            </p>
            <div className="hero2-actions">
              <a href="#work" className="primary-button">Explore my work <span>↓</span></a>
              <a href="#contact" className="text-button">Start a conversation <span>↗</span></a>
            </div>
          </div>

          <div className="hero2-stats">
            <div><b><Count to={8} /></b><span>PROJECTS</span></div>
            <div><b><Count to={4} /></b><span>SERVICES</span></div>
            <div><b><Count to={3} /></b><span>LANGUAGES</span></div>
          </div>

          <div className="hero2-social">
            <a href="https://www.linkedin.com/in/vidya-waghchaure-17113938a?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" aria-label="LinkedIn"><svg viewBox="0 0 24 24"><path d="M4.98 3.5a2.5 2.5 0 11-.02 5 2.5 2.5 0 01.02-5zM3 9.75h4V21H3zM9.75 9.75h3.8v1.6h.06c.53-1 1.82-2.05 3.75-2.05 4 0 4.74 2.63 4.74 6.05V21h-4v-5.06c0-1.2-.02-2.76-1.68-2.76-1.69 0-1.95 1.32-1.95 2.67V21h-4z"/></svg></a>
            <a href="https://github.com/vidyawaghchaure-data" aria-label="GitHub"><svg viewBox="0 0 24 24"><path d="M12 .5a11.5 11.5 0 00-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 015.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.8 1.19 1.83 1.19 3.08 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0012 .5z"/></svg></a>
            <a href="https://www.instagram.com/codewith_vidya?igsh=eGgwNGEyNWNlaWRt" aria-label="Instagram"><svg viewBox="0 0 24 24"><path d="M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm0 2a3 3 0 00-3 3v10a3 3 0 003 3h10a3 3 0 003-3V7a3 3 0 00-3-3zm5 3.5A4.5 4.5 0 1112 16.5a4.5 4.5 0 010-9zm0 2A2.5 2.5 0 1012 14.5a2.5 2.5 0 000-5zm5.2-3.2a1.1 1.1 0 110 2.2 1.1 1.1 0 010-2.2z"/></svg></a>
          </div>

          <div className="scroll-indicator">
            <span />
            Scroll to explore
          </div>
        </section>

        {/* =================================================
            ABOUT STRIP
        ================================================= */}

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[...techList, ...techList].map((item, i) => (
              <span key={i}>
                {item}
                <i>✦</i>
              </span>
            ))}
          </div>
        </div>

        <Scrapbook />

        <section
          id="contact"
          className="contact-section"
        >

          <div className="section-shell">

            <div className="contact-grid">

              <div className="contact-copy reveal">

                <div className="section-kicker">
                  <span>05</span>
                  CONTACT
                </div>

                <h2>
                  Have an idea?
                  <em>
                    Let's build it.
                  </em>
                </h2>

                <p>
                  Whether it's a website,
                  dashboard, AI project or
                  database-driven system,
                  I'm always open to building
                  something meaningful.
                </p>

              </div>

              <div className="contact-panel reveal delay-1">

                <a
                  href="mailto:codewithvidya14@gmail.com"
                  className="contact-email"
                >
                  Let's start a conversation
                  <span>↗</span>
                </a>

                <div className="contact-details">

                  <div>
                    <span>
                      BASED IN
                    </span>

                    <strong>
                      Maharashtra, India
                    </strong>
                  </div>

                  <div>
                    <span>
                      FOCUS
                    </span>

                    <strong>
                      Development · Data · AI
                    </strong>
                  </div>

                </div>

              </div>

            </div>

          </div>

        </section>

      </main>

      {/* ===================================================
          FOOTER
      =================================================== */}

      <footer className="footer">

        <div className="footer-left">
          <span>© 2026</span>
          <strong>
            CodeWithVidya
          </strong>
        </div>

        <div className="footer-center">
          Built with curiosity.
        </div>

        <a
          href="#home"
          className="back-top"
        >
          Back to top
          <span>↑</span>
        </a>

      </footer>

    </div>
  );
}

export default App;
import { useState } from "react";
import AuthModal, { getSession, logout } from "./Auth.jsx";

const projects = [
  { name: "PixelProof", tag: "AI", link:"https://github.com/vidyawaghchaure-data/PixelProof-AI",  summary: "Detects AI-generated and manipulated images and explains the result in plain language.", stack: ["Python", "Flask", "Computer Vision"] },
  { name: "Banking Dashboard", tag: "Data",  link: "https://github.com/vidyawaghchaure-data/Banking_Analytics_Dashboard", summary: "Turns raw operational data into trends and decision-ready metrics.", stack: ["Power BI", "SQL", "Analytics"] },
  { name: "EduManage", tag: "Web", link: "https://github.com/vidyawaghchaure-data/EduManage", summary: "Education management system to organise students, courses and records in one place.", stack: ["Python", "Flask", "NLP"] },
  { name: "Customer Churn", tag: "Data", link: "https://github.com/vidyawaghchaure-data/customer-churn-analysis", summary: "Explores customer data and predicts churn through a simple web interface.", stack: ["Python", "MySQL", "Flask"] },
  { name: "AI SQL Assistant", tag: "AI", link: "https://github.com/vidyawaghchaure-data/AI-SQL-Assistant", summary: "Converts natural-language questions into SQL queries and insights.", stack: ["Python", "SQL", "MySQL"] },
  { name: "Student CSV Data Analyzer", tag: "Data", link: "https://github.com/vidyawaghchaure-data/student-csv-data-analyzer-python", summary: "Analyzes student CSV data to show performance, trends and key insights in a clear view.", stack: ["Python", "Pandas", "CSV"] },
  { name: "Expense Tracker", tag: "Data", link: "https://github.com/vidyawaghchaure-data/expense-tracker-python", summary: "Lightweight tracker that categorises spending and summarises it visually.", stack: ["Python", "CSV"] },
  { name: "Tech Builders", tag: "Web", link: "https://github.com/vidyawaghchaure-data/tech-builders", summary: "Modern platform that presents digital services and project work.", stack: ["React", "Vite", "CSS"] },
];

const CONTACT_EMAIL = "codewithvidya14@gmail.com";
const PHOTO_LINK = "https://www.google.com/search?q=Vidya+Waghchaure+CodeWithVidya";

const pills = {
  left: ["Web Development", "Data Dashboards", "Database Systems"],
  right: ["AI Projects", "Business Websites", "Automation"],
};

const toolkit = [
  ["Python", "Core language"], ["SQL / MySQL", "Databases"], ["React + Vite", "Frontend"],
  ["Power BI", "Data analytics"], ["Flask", "Backend APIs"], ["Computer Vision", "AI & OCR"],
];

const steps = [
  ["Discussion", "Understanding the client's requirement."],
  ["Planning & Design", "Deciding the design and features of the project."],
  ["Development", "Coding, testing and revisions."],
  ["Delivery", "Final project and deployment."],
];

const Squiggle = () => (
  <svg className="squiggle" viewBox="0 0 220 14" aria-hidden="true">
    <path d="M2 8 Q 14 0 27 8 T 52 8 T 77 8 T 102 8 T 127 8 T 152 8 T 177 8 T 218 8" />
  </svg>
);

function Visual({ tag }) {
  if (tag === "Data")
    return <div className="vis vis-data">{[40, 70, 55, 90, 65, 80].map((h, i) => <i key={i} style={{ "--h": `${h}%`, "--d": `${i * 0.1}s` }} />)}</div>;
  if (tag === "Web")
    return <div className="vis vis-web"><p><b /><b /><b /></p><span /><span /><span /></div>;
  return <div className="vis vis-ai"><em /><u /></div>;
}

export default function Scrapbook({ afterWork }) {
  const [filter, setFilter] = useState("All");
  const [user, setUser] = useState(getSession);
  const [auth, setAuth] = useState({ open: false, link: "" });
  const openProject = (link) => {
    if (user) window.open(link, "_blank", "noopener,noreferrer");
    else setAuth({ open: true, link });
  };
  const shown = filter === "All" ? projects : projects.filter((p) => p.tag === filter);

  return (
    <>
      {/* WHO AM I */}
      <section id="about" className="sb sb-light">
        <div className="sb-wrap sb-who">
          <div className="sb-photos reveal">
            <figure className="polaroid p-main" style={{ cursor: "pointer" }} onClick={() => window.open(PHOTO_LINK, "_blank")}>
              <span className="tape" /><img src="/profile.jpeg" alt="Vidya Waghchaure - CodeWithVidya developer" /><figcaption>hello, I'm Vidya!</figcaption>
            </figure>
            <div className="note n-1">Python • SQL • React</div>
            <div className="stamp s-1"><b>10+</b>projects</div>
            <div className="stamp s-2"><b>05</b>services</div>
          </div>
          <div className="sb-text reveal delay-1">
            <h2><span className="big">WHO</span><span className="script">am I</span></h2>
            <Squiggle />
            <p>I'm Vidya Waghchaure, a computer engineering student and aspiring developer
  passionate about web development, data analytics, database management
  and AI-powered applications.</p>
            <p>I care about the details between an idea and the person using it: clear interfaces, clean data and code that is easy to maintain.</p>
            <a href="#contact" className="primary-button">Let's work together <span>↗</span></a>
          </div>
        </div>
      </section>

      {/* NICHE & TOOLKIT */}
      <section id="specialities" className="sb sb-dark">
        <div className="sb-wrap">
          <h2 className="sb-title reveal"><span className="script">My Niche &amp;</span><span className="big">SPECIALITIES</span></h2>
          <div className="sb-niche">
            <div className="pill-col reveal">{pills.left.map((t, i) => <span key={t} className="sticker" style={{ "--r": `${i % 2 ? 3 : -3}deg`, "--d": `${i * 0.4}s` }}>{t}</span>)}</div>
            <div className="niche-center reveal delay-1">
              <svg className="ring" viewBox="0 0 300 300" aria-hidden="true">
                <defs><path id="circ" d="M150,150 m-118,0 a118,118 0 1,1 236,0 a118,118 0 1,1 -236,0" /></defs>
                <text><textPath href="#circ">CREATIVE TOOLKIT • WEB • DATA • AI • CODE • </textPath></text>
              </svg>
              <img src="/vidya-cutout.png" alt="Vidya Waghchaure - Computer Engineering and Technology" />
            </div>
            <div className="pill-col reveal delay-2">{pills.right.map((t, i) => <span key={t} className="sticker" style={{ "--r": `${i % 2 ? -3 : 3}deg`, "--d": `${i * 0.4 + 0.2}s` }}>{t}</span>)}</div>
          </div>
          <div className="toolkit">
            {toolkit.map(([name, sub], i) => (
              <div key={name} className="tool reveal" style={{ transitionDelay: `${i * 0.07}s` }}>
                <span className="tick">✓</span><div><b>{name}</b><small>{sub}</small></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WORK */}
      <section id="work" className="sb sb-light">
        <div className="sb-wrap">
          <h2 className="sb-title dark reveal"><span className="script">Selected</span><span className="big">WORK</span></h2>
          
          <div className="tabs-sb">
            {["All", "AI", "Data", "Web"].map((f) => (
              <button key={f} className={filter === f ? "on" : ""} onClick={() => setFilter(f)}>{f}</button>
            ))}
          </div>
          <div className="polaroids">
            {shown.map((p, i) => (
              <article key={p.name} className="card-sb" style={{ "--rot": `${[-2.5, 2, -1.5, 3, -3, 1.5, -2, 2.5][i % 8]}deg`, "--i": i }}>
                <span className="tape" />
                {p.forSale && <span className="sale-badge">FOR SALE</span>}
                <Visual tag={p.tag} />
                <span className="hash">#{p.tag}</span>
                <h3>{p.name}</h3>
                <p>{p.summary}</p>
                <div className="chips-sb">{p.stack.map((t) => <span key={t}>{t}</span>)}</div>
                {p.link && (
                <a
                   href={p.link}
                   target="_blank"
                   rel="noopener noreferrer"
                   className="proj-link"
                   onClick={(e) => {
                   e.preventDefault();
                   openProject(p.link);
                  }}
                  >
                   View project ↗
                    </a>
                   )}
                {p.forSale && (
                  <a
                    className="buy-btn"
                    href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Buy project: " + p.name)}&body=${encodeURIComponent("Hi Vidya,\n\nI want to buy the project: " + p.name + ".\nPlease share the details.\n\nThanks")}`}
                  >
                    Buy this project{p.price ? ` • ${p.price}` : ""}
                  </a>
                )}
              </article>
            ))}
          </div>

          {/* CASE STUDY */}
          <div className="case reveal">
            <div className="phone"><div className="phone-in"><i /><i /><i /><div className="scan" /></div></div>
            <div className="case-text">
              <span className="script">Case study</span>
              <h3>PixelProof</h3>
              <ul>
                <li><b>Problem</b>Fake and edited images spread easily and are hard to spot.</li>
                <li><b>Approach</b>Computer-vision checks wrapped in a simple Flask interface.</li>
                <li><b>Result</b>A clear verdict with a plain-language explanation.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {afterWork}

      {/* HOW IT WORKS */}
      <section id="process" className="sb sb-dark">
        <div className="sb-wrap">
          <h2 className="sb-title reveal"><span className="script">My Working</span><span className="big">PROCESS</span></h2>
          <div className="steps-sb">
            {steps.map(([t, d], i) => (
              <div key={t} className="step-sb reveal" style={{ transitionDelay: `${i * 0.12}s` }}>
                <span className="num">{i + 1}</span><h4>{t}</h4><p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <AuthModal
        open={auth.open}
        link={auth.link}
        onClose={() => setAuth({ open: false, link: "" })}
        onAuthed={setUser}
      />
    </>
  );
}

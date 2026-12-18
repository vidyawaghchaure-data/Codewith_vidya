import { useState } from "react";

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

function Visual({ tag }) {
  if (tag === "Data")
    return <div className="vis vis-data">{[40, 70, 55, 90, 65, 80].map((h, i) => <i key={i} style={{ "--h": `${h}%`, "--d": `${i * 0.1}s` }} />)}</div>;
  if (tag === "Web")
    return <div className="vis vis-web"><p><b /><b /><b /></p><span /><span /><span /></div>;
  return <div className="vis vis-ai"><em /><u /></div>;
}

export default function Scrapbook({ afterWork }) {
  const [filter, setFilter] = useState("All");
  const shown = filter === "All" ? projects : projects.filter((p) => p.tag === filter);

  return (
    <>
      {/* WHO AM I (freeform magazine layout) */}
      <section id="about" className="ab">
        <div className="ab-stage reveal">
          <div className="ab-panel">
            <span className="ab-tag">coding ideas, building solutions</span>
            <h2 className="ab-name">VIDYA<br />WAGHCHAURE</h2>
            <p className="ab-role">DEVELOPER</p>
            <i className="ab-line" />
            <p className="ab-sub">Web Development / Data / AI</p>
            <p className="ab-text">I'm Vidya Waghchaure, a computer engineering student and aspiring developer passionate about web development, data analytics, database management and AI-powered applications.</p>
            <p className="ab-text">I care about the details between an idea and the person using it: clear interfaces, clean data and code that is easy to maintain.</p>
            <a href="#contact" className="primary-button">Let's work together <span>↗</span></a>

            <svg className="ab-stamp" viewBox="0 0 120 120" aria-hidden="true">
              <defs><path id="stampPath" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" /></defs>
              <circle cx="60" cy="60" r="57" /><circle cx="60" cy="60" r="29" />
              <text><textPath href="#stampPath">CODE OVER COMPLEXITY • ALWAYS LEARNING • </textPath></text>
              <text x="60" y="66" textAnchor="middle" className="stamp-mid">{"</>"}</text>
            </svg>
          </div>

          <img className="ab-photo" src="/profile.png" alt="Vidya Waghchaure - CodeWithVidya developer" onClick={() => window.open(PHOTO_LINK, "_blank")} />

          <div className="ab-paper"><span className="tape" />Clean code<br />shapes<br />everything</div>

          <div className="ab-film" aria-hidden="true">
            <b className="ab-film-text">CODEWITHVIDYA · 400</b>
            <div className="ab-frame"><Visual tag="Data" /></div>
            <div className="ab-frame"><Visual tag="Web" /></div>
            <div className="ab-frame"><Visual tag="AI" /></div>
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
              <img src="/profile.png" alt="Vidya Waghchaure - Computer Engineering and Technology" />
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
                  <a className="proj-link" href={p.link} target="_blank" rel="noopener noreferrer">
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
    </>
  );
}
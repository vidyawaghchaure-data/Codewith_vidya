import { useEffect, useState } from "react";

/* ---------- EDIT YOUR DETAILS HERE ---------- */
const EMAIL = "codewithvidya14@gmail.com";
const WHATSAPP = "91XXXXXXXXXX";                       // country code + number, no + or spaces
const INSTAGRAM = "https://www.instagram.com/YOUR_USERNAME";

const services = [
  { n: "01", title: "Website Development", items: ["Business Websites", "Portfolio Websites", "Landing Pages", "Responsive Websites"], price: "Starting from ₹2,999" },
  { n: "02", title: "Web Application Development", items: ["Custom Web Applications", "Student Management Systems", "Business Management Systems", "Dashboard Development"], price: "Custom Pricing" },
  { n: "03", title: "UI/UX & Frontend Design", items: ["Modern UI Design", "React Development", "Responsive Layouts", "Website Redesign"], price: "Custom Pricing" },
  { n: "04", title: "Python Development", items: ["Python Applications", "Automation Scripts", "Data Processing", "Custom Python Projects"], price: "Custom Pricing" },
  { n: "05", title: "Database & Data Solutions", items: ["MySQL Database", "SQL Queries", "Database Design", "Data Analysis & Dashboards"], price: "Custom Pricing" },
  { n: "06", title: "Digital Branding & Design", items: ["Visiting Card Design", "Business Posters", "Social Media Creatives", "Digital Business Catalogue"], price: "Starting from ₹299" },
];

const table = [
  ["Website Development", "Business, Portfolio, Landing pages"],
  ["Web Application", "Custom web applications"],
  ["UI/UX Design", "Website and app interfaces"],
  ["Software Development", "Custom software solutions"],
  ["Database Solutions", "SQL, MySQL database work"],
  ["Python Development", "Automation and Python projects"],
  ["Website Maintenance", "Bug fixes and updates"],
  ["Documentation", "Technical reports and PPT"],
];

const plans = [
  { name: "Basic Website", price: "Starting ₹2,999", note: "Portfolio or landing page", service: "Website Development" },
  { name: "Business Website", price: "Starting ₹5,999", note: "Multi-page business site", service: "Website Development" },
  { name: "Custom Web Application", price: "Get Quote", note: "Tailored to your needs", service: "Web Application Development" },
  { name: "Python / Database Projects", price: "Get Quote", note: "Automation, SQL, dashboards", service: "Python Development" },
];

/* Add REAL client reviews here: { name: "Client Name", role: "Company / City", text: "Their feedback" } */
const testimonials = [];

const budgets = ["Under ₹5,000", "₹5,000 – ₹15,000", "₹15,000 – ₹50,000", "₹50,000+", "Not sure yet"];
const pick = (service) => window.dispatchEvent(new CustomEvent("cwv:service", { detail: service }));

export function Services() {
  return (
    <section id="services" className="sb sb-dark">
      <div className="sb-wrap">
        <div className="x-hero reveal">
          <span className="script">My Services</span>
          <h2 className="big">TURNING YOUR IDEAS INTO DIGITAL SOLUTIONS.</h2>
          <p>From websites to custom software solutions, I help individuals and businesses build their digital presence with creative and reliable technology.</p>
          <div className="x-btns">
            <a href="#service-list" className="primary-button">Explore Services <span>↓</span></a>
            <a href="#contact" className="text-button">Let's Discuss Your Project <span>↗</span></a>
          </div>
        </div>

        <div id="service-list" className="x-cards">
          {services.map((s, i) => (
            <article key={s.n} className="x-card reveal" style={{ transitionDelay: `${(i % 3) * 0.1}s` }}>
              <span className="x-num">{s.n}</span>
              <h3>{s.title}</h3>
              <ul>{s.items.map((it) => <li key={it}>{it}</li>)}</ul>
              <div className="x-card-foot">
                <b>{s.price}</b>
                <a href="#contact" onClick={() => pick(s.title)}>Get a Quote ↗</a>
              </div>
            </article>
          ))}
        </div>

        <div className="x-table-wrap reveal">
          <h3 className="x-sub">Everything I can do for you</h3>
          <table className="x-table">
            <thead><tr><th>Service</th><th>What I do</th></tr></thead>
            <tbody>{table.map(([a, b]) => <tr key={a}><td>{a}</td><td>{b}</td></tr>)}</tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export function Pricing() {
  return (
    <section id="pricing" className="sb sb-light">
      <div className="sb-wrap">
        <h2 className="sb-title dark reveal"><span className="script">Pricing &amp;</span><span className="big">GET A QUOTE</span></h2>
        <div className="x-prices">
          {plans.map((p, i) => (
            <div key={p.name} className="x-plan reveal" style={{ transitionDelay: `${i * 0.08}s` }}>
              <span className="tape" />
              <h3>{p.name}</h3>
              <strong>{p.price}</strong>
              <p>{p.note}</p>
              <a href="#contact" className="x-plan-btn" onClick={() => pick(p.service)}>{p.price === "Get Quote" ? "Get a Quote" : "Choose this"} ↗</a>
            </div>
          ))}
        </div>
        <p className="x-fine reveal">Prices depend on the features, pages and timeline you need. Send an enquiry for an exact quote.</p>
      </div>
    </section>
  );
}

export function Testimonials() {
  return (
    <section id="testimonials" className="sb sb-light">
      <div className="sb-wrap">
        <h2 className="sb-title dark reveal"><span className="script">Client</span><span className="big">REVIEWS</span></h2>
        <div className="x-testi">
          {testimonials.length === 0 ? (
            <div className="x-empty reveal">
              <span className="script">Your review here</span>
              <p>I'm building my client list. Work with me and your feedback will be featured on this page.</p>
              <a href="#contact" className="primary-button">Start a project <span>↗</span></a>
            </div>
          ) : testimonials.map((t, i) => (
            <figure key={i} className="x-quote reveal" style={{ transitionDelay: `${i * 0.1}s` }}>
              <span className="tape" />
              <blockquote>“{t.text}”</blockquote>
              <figcaption><b>{t.name}</b>{t.role}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Enquiry() {
  const [f, setF] = useState({ name: "", email: "", phone: "", service: services[0].title, budget: budgets[0], message: "" });
  useEffect(() => {
    const h = (e) => setF((p) => ({ ...p, service: e.detail }));
    window.addEventListener("cwv:service", h);
    return () => window.removeEventListener("cwv:service", h);
  }, []);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const text = `Hi Vidya, I'd like to discuss a project.\n\nName: ${f.name}\nEmail: ${f.email}\nPhone: ${f.phone}\nService: ${f.service}\nBudget: ${f.budget}\n\nDetails:\n${f.message}`;
  const submit = (e) => {
    e.preventDefault();
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Project enquiry: " + f.service)}&body=${encodeURIComponent(text)}`;
  };

  return (
    <>
      <form className="x-form" onSubmit={submit}>
        <label>Full Name<input required value={f.name} onChange={set("name")} autoComplete="name" /></label>
        <div className="x-row">
          <label>Email<input required type="email" value={f.email} onChange={set("email")} autoComplete="email" /></label>
          <label>Phone Number<input type="tel" value={f.phone} onChange={set("phone")} autoComplete="tel" /></label>
        </div>
        <div className="x-row">
          <label>Service Required
            <select value={f.service} onChange={set("service")}>
              {services.map((s) => <option key={s.n}>{s.title}</option>)}
              <option>Website Maintenance</option>
              <option>Documentation</option>
              <option>Other</option>
            </select>
          </label>
          <label>Project Budget
            <select value={f.budget} onChange={set("budget")}>{budgets.map((b) => <option key={b}>{b}</option>)}</select>
          </label>
        </div>
        <label>Project Description<textarea required rows={4} value={f.message} onChange={set("message")} /></label>
        <button className="primary-button" type="submit">Submit Enquiry <span>↗</span></button>
        <div className="x-links">
          <a href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">Instagram</a>
        </div>
      </form>
    </>
  );
}

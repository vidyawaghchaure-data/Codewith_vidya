import { useEffect, useState } from "react";
import { supabase, SUPABASE_ON } from "./supabase.js";

export const services = [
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

export const budgets = ["Under ₹5,000", "₹5,000 – ₹15,000", "₹15,000 – ₹50,000", "₹50,000+", "Not sure yet"];
const pick = (service) => window.dispatchEvent(new CustomEvent("cwv:service", { detail: service }));

export function Services() {
  return (
    <section id="services" className="sb sb-dark">
      <div className="sb-wrap">
        <div className="x-hero reveal">
          <span className="script">My Services</span>
          <h2 className="big">TURNING YOUR IDEAS INTO DIGITAL SOLUTIONS.</h2>
          <p> <p>
  CodeWithVidya offers professional website development, custom web
  applications, Python programming, SQL and MySQL database solutions,
  data analytics dashboards, UI/UX design and digital branding services.
  I help students, individuals and businesses turn their ideas into
  practical digital solutions.
</p></p>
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

const starText = (n) => "★".repeat(n) + "☆".repeat(5 - n);

function FeedbackForm() {
  const [f, setF] = useState({ name: "", role: "", rating: 0, message: "", website: "" });
  const [hover, setHover] = useState(0);
  const [status, setStatus] = useState("idle"); // idle | sending | done
  const [error, setError] = useState("");
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    if (!f.name.trim()) return setError("Please enter your name.");
    if (!f.rating) return setError("Please choose a star rating.");
    if (f.message.trim().length < 10) return setError("Please write at least 10 characters.");
    if (f.website) return setStatus("done");                 // honeypot: bots fill this hidden field
    if (!SUPABASE_ON) return setError("Feedback is not available right now. Please email me instead.");
    setStatus("sending");
    const { error: dbError } = await supabase.from("feedback").insert({
      name: f.name.trim(), role: f.role.trim() || null, rating: f.rating, message: f.message.trim(),
    });
    if (dbError) { setStatus("idle"); return setError("Could not send right now. Please try again later."); }
    setStatus("done");
  };

  if (status === "done")
    return (
      <div className="x-fb x-fb-done reveal">
        <span className="tape" />
        <svg className="enq-check" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="45" /><path d="M30 52 L44 66 L71 36" /></svg>
        <span className="script">Thank you!</span>
        <p>Your feedback has been received. It will appear on this page after I review it.</p>
      </div>
    );

  return (
    <form className="x-fb reveal" onSubmit={submit} noValidate>
      <span className="tape" />
      <span className="script">Share your feedback</span>
      <p className="x-fb-sub">Worked with me or tried one of my projects? Tell me how it went.</p>
      <div className="x-fb-grid">
        <label>Your Name<input value={f.name} onChange={set("name")} autoComplete="name" maxLength={80} /></label>
        <label>Role / Company (optional)<input value={f.role} onChange={set("role")} maxLength={80} /></label>
      </div>
      <p className="x-fb-label">Your Rating</p>
      <div className="x-stars" onMouseLeave={() => setHover(0)}>
        {[1, 2, 3, 4, 5].map((n) => (
          <button type="button" key={n} aria-label={`${n} star${n > 1 ? "s" : ""}`} className={`x-star ${n <= (hover || f.rating) ? "on" : ""}`}
            onMouseEnter={() => setHover(n)} onClick={() => setF({ ...f, rating: n })}>★</button>
        ))}
      </div>
      <label>Your Feedback
        <textarea rows={4} maxLength={500} value={f.message} onChange={set("message")} />
      </label>
      <span className="x-fb-count">{f.message.length}/500</span>
      <label className="enq-hp" aria-hidden="true">Website<input tabIndex={-1} autoComplete="off" value={f.website} onChange={set("website")} /></label>
      {error && <p className="enq-error" role="alert">{error}</p>}
      <button className="primary-button" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending..." : "Submit Feedback"} <span>↗</span>
      </button>
    </form>
  );
}

export function Testimonials() {
  const [approved, setApproved] = useState([]);

  useEffect(() => {
    if (!SUPABASE_ON) return;
    supabase.from("feedback").select("name,role,rating,message").eq("approved", true)
      .order("created_at", { ascending: false }).limit(9)
      .then(({ data }) => { if (data) setApproved(data); });
  }, []);

  const all = [...testimonials, ...approved];

  return (
    <section id="testimonials" className="sb sb-light">
      <div className="sb-wrap">
        <h2 className="sb-title dark reveal"><span className="script">Client</span><span className="big">REVIEWS</span></h2>
        <div className="x-testi">
          {all.length === 0 ? (
            <div className="x-empty">
              <span className="script">Your review here</span>
              <p>I'm building my client list. Share your feedback below and it will be featured on this page.</p>
            </div>
          ) : all.map((t, i) => (
            <figure key={i} className="x-quote" style={{ animationDelay: `${i * 0.08}s` }}>
              <span className="tape" />
              {t.rating ? <div className="x-rate" aria-label={`${t.rating} out of 5`}>{starText(t.rating)}</div> : null}
              <blockquote>“{t.text || t.message}”</blockquote>
              <figcaption><b>{t.name}</b>{t.role}</figcaption>
            </figure>
          ))}
        </div>
        <FeedbackForm />
      </div>
    </section>
  );
}

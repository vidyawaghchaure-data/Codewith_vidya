import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { supabase, SUPABASE_ON } from "./supabase.js";
import { services, budgets } from "./Extras.jsx";

/* ---------- EDIT YOUR DETAILS HERE ---------- */
const EMAIL = "codewithvidya14@gmail.com";
const WHATSAPP = "9172592496";                       // country code + number, no + or spaces
const INSTAGRAM = "https://www.instagram.com/codewith_vidya?igsh=eGgwNGEyNWNlaWRt";

const serviceOptions = [...services.map((s) => s.title), "Website Maintenance", "Documentation", "Other"];
const labels = ["About you", "Project", "Details"];
const MAX = 1000;
const emailOk = (v) => /^\S+@\S+\.\S+$/.test(v);
const colors = ["var(--pale-green)", "var(--dark-olive)", "var(--deep-olive)", "var(--medium-olive)", "var(--olive-soft)"];

const slide = {
  enter: (d) => ({ opacity: 0, x: d * 50 }),
  center: { opacity: 1, x: 0, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } },
  exit: (d) => ({ opacity: 0, x: d * -50, transition: { duration: 0.25 } }),
};

export default function Enquiry() {
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [f, setF] = useState({ name: "", email: "", phone: "", service: "", budget: "", message: "", website: "" });
  const [error, setError] = useState("");
  const [status, setStatus] = useState("idle"); // idle | sending | done

  useEffect(() => {
    const h = (e) => setF((p) => ({ ...p, service: e.detail }));
    window.addEventListener("cwv:service", h);
    return () => window.removeEventListener("cwv:service", h);
  }, []);

  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const text = `Hi Vidya, I'd like to discuss a project.\n\nName: ${f.name}\nEmail: ${f.email}\nPhone: ${f.phone}\nService: ${f.service}\nBudget: ${f.budget}\n\nDetails:\n${f.message}`;

  const validate = () => {
    if (step === 0) {
      if (!f.name.trim()) return "Please enter your name.";
      if (!emailOk(f.email.trim())) return "Please enter a valid email address.";
    }
    if (step === 1 && !f.service) return "Please choose the service you need.";
    if (step === 2 && f.message.trim().length < 10) return "Please describe your project (at least 10 characters).";
    return "";
  };

  const go = (n) => {
    if (n > step) { const err = validate(); if (err) return setError(err); }
    setError(""); setDir(n > step ? 1 : -1); setStep(n);
  };

  const send = async () => {
    if (f.website) return setStatus("done");           // honeypot: bots fill this hidden field
    setStatus("sending"); setError("");
    if (SUPABASE_ON) {
      const { error: dbError } = await supabase.from("enquiries").insert({
        name: f.name.trim(), email: f.email.trim(), phone: f.phone.trim() || null,
        service: f.service, budget: f.budget || null, message: f.message.trim(),
      });
      if (dbError) { setStatus("idle"); return setError("Could not send right now. Please try again, or use WhatsApp / Email."); }
    } else {
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Project enquiry: " + f.service)}&body=${encodeURIComponent(text)}`;
    }
    setStatus("done");
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (step < 2) go(step + 1);
    else { const err = validate(); if (err) setError(err); else send(); }
  };

  const reset = () => { setF({ name: "", email: "", phone: "", service: "", budget: "", message: "", website: "" }); setStep(0); setStatus("idle"); };

  return (
    <section id="contact" className="sb sb-dark enq">
      <span className="enq-orb o1" /><span className="enq-orb o2" />
      <div className="sb-wrap enq-grid">
        <div className="enq-left reveal">
          <span className="script">Hire Me</span>
          <h2 className="big">HAVE AN IDEA? LET'S BUILD IT.</h2>
          <p>Whether it's a website, dashboard, AI project or database-driven system, I'm always open to building something meaningful.</p>
          <div className="enq-cards">
            <a className="enq-link" href={`mailto:${EMAIL}`}><span className="enq-ico">@</span><span><small>Email</small><b>{EMAIL}</b></span></a>
            <a className="enq-link" href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener noreferrer"><span className="enq-ico">WA</span><span><small>WhatsApp</small><b>Chat with me</b></span></a>
            <a className="enq-link" href={INSTAGRAM} target="_blank" rel="noopener noreferrer"><span className="enq-ico">IG</span><span><small>Instagram</small><b>Follow my work</b></span></a>
            <div className="enq-link"><span className="enq-ico">IN</span><span><small>Based in</small><b>Maharashtra, India</b></span></div>
          </div>
        </div>

        <div className="enq-card reveal delay-1">
          <span className="tape" />
          {status === "done" ? (
            <motion.div className="enq-done" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
              <div className="enq-conf" aria-hidden="true">
                {Array.from({ length: 18 }, (_, i) => (
                  <i key={i} style={{ "--x": `${Math.round(Math.cos(i * 1.7) * (90 + (i % 4) * 30))}px`, "--y": `${Math.round(Math.sin(i * 1.7) * (80 + (i % 3) * 30) - 40)}px`, "--r": `${i * 47}deg`, "--c": colors[i % 5], animationDelay: `${(i % 6) * 0.05}s` }} />
                ))}
              </div>
              <svg className="enq-check" viewBox="0 0 100 100" aria-hidden="true">
                <circle cx="50" cy="50" r="45" /><path d="M30 52 L44 66 L71 36" />
              </svg>
              <span className="script">Thank you,</span>
              <h3 className="enq-h">{f.name.split(" ")[0]}!</h3>
              <p className="enq-sub">{SUPABASE_ON ? "Your enquiry has reached me. I'll get back to you soon." : "Your mail app should open with the enquiry ready to send."}</p>
              <div className="enq-actions">
                <button type="button" className="enq-back" onClick={reset}>Send another</button>
                <a className="primary-button" href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`} target="_blank" rel="noopener noreferrer">Also WhatsApp me <span>↗</span></a>
              </div>
            </motion.div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="enq-form">
              <div className="enq-steps" style={{ "--p": step / 2 }}>
                {labels.map((l, i) => (
                  <div key={l} className={`enq-step ${i <= step ? "on" : ""}`}><span className="enq-dot">{i < step ? "✓" : i + 1}</span>{l}</div>
                ))}
              </div>

              <div className="enq-body">
                <AnimatePresence mode="wait" custom={dir}>
                  <motion.div key={step} custom={dir} variants={slide} initial="enter" animate="center" exit="exit">
                    {step === 0 && (
                      <>
                        <h3 className="enq-h">Let's start with you</h3>
                        <p className="enq-sub">Tell me who I'm talking to.</p>
                        <div className="enq-fields">
                          <label>Full Name<input value={f.name} onChange={set("name")} autoComplete="name" /></label>
                          <label>Email<input type="email" value={f.email} onChange={set("email")} autoComplete="email" /></label>
                          <label>Phone Number <input type="tel" value={f.phone} onChange={set("phone")} autoComplete="tel" /></label>
                        </div>
                      </>
                    )}
                    {step === 1 && (
                      <>
                        <h3 className="enq-h">What do you need?</h3>
                        <p className="enq-sub">Pick a service and your budget.</p>
                        <div className="enq-chips">
                          {serviceOptions.map((s) => (
                            <button type="button" key={s} className="enq-chip" aria-pressed={f.service === s} onClick={() => setF({ ...f, service: s })}>{s}</button>
                          ))}
                        </div>
                        <p className="enq-label">Project Budget</p>
                        <div className="enq-chips">
                          {budgets.map((b) => (
                            <button type="button" key={b} className="enq-chip" aria-pressed={f.budget === b} onClick={() => setF({ ...f, budget: b })}>{b}</button>
                          ))}
                        </div>
                      </>
                    )}
                    {step === 2 && (
                      <>
                        <h3 className="enq-h">Tell me about it</h3>
                        <p className="enq-sub">{f.service}{f.budget ? ` · ${f.budget}` : ""}</p>
                        <div className="enq-fields">
                          <label>Project Description
                            <textarea rows={6} maxLength={MAX} value={f.message} onChange={set("message")} />
                          </label>
                          <span className="enq-count">{f.message.length}/{MAX}</span>
                          <label className="enq-hp" aria-hidden="true">Website<input tabIndex={-1} autoComplete="off" value={f.website} onChange={set("website")} /></label>
                        </div>
                      </>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              {error && <p className="enq-error" role="alert">{error}</p>}
              <div className="enq-actions">
                {step > 0 && <button type="button" className="enq-back" onClick={() => go(step - 1)}>← Back</button>}
                <button type="submit" className="primary-button" disabled={status === "sending"}>
                  {step < 2 ? "Next" : status === "sending" ? "Sending..." : "Submit Enquiry"} <span>{step < 2 ? "→" : "↗"}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

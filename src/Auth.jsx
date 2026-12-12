import { useEffect, useState } from "react";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, updateProfile } from "firebase/auth";
import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import { auth, db, FIREBASE_ON } from "./firebase.js";

const USERS_KEY = "cwv_users";
const SESSION_KEY = "cwv_session";

const read = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
};
const write = (key, value) => {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage blocked */ }
};

const sha256 = async (text) => {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
};

export const getSession = () => read(SESSION_KEY, null);
export const logout = () => {
  try { localStorage.removeItem(SESSION_KEY); } catch { /* ignore */ }
  if (FIREBASE_ON) signOut(auth).catch(() => {});
};

const friendly = (err) => {
  const map = {
    "auth/email-already-in-use": "This email is already registered. Please log in.",
    "auth/invalid-credential": "Wrong email or password.",
    "auth/wrong-password": "Wrong email or password.",
    "auth/user-not-found": "Wrong email or password.",
    "auth/weak-password": "Password must be at least 6 characters.",
    "auth/too-many-requests": "Too many attempts. Please try again later.",
    "auth/network-request-failed": "Network error. Check your internet connection.",
  };
  return new Error(map[err.code] || err.message || "Something went wrong.");
};

async function register({ name, email, password }) {
  const key = email.trim().toLowerCase();
  if (FIREBASE_ON) {
    try {
      const cred = await createUserWithEmailAndPassword(auth, key, password);
      await updateProfile(cred.user, { displayName: name.trim() });
      await setDoc(doc(db, "users", cred.user.uid), { name: name.trim(), email: key, createdAt: serverTimestamp(), lastLogin: serverTimestamp() });
      const session = { name: name.trim(), email: key };
      write(SESSION_KEY, session);
      return session;
    } catch (err) { throw friendly(err); }
  }
  const users = read(USERS_KEY, {});
  if (users[key]) throw new Error("This email is already registered. Please log in.");
  const salt = crypto.getRandomValues(new Uint8Array(8)).join("");
  users[key] = { name: name.trim(), salt, hash: await sha256(salt + password) };
  write(USERS_KEY, users);
  const session = { name: name.trim(), email: key };
  write(SESSION_KEY, session);
  return session;
}

async function login({ email, password }) {
  const key = email.trim().toLowerCase();
  if (FIREBASE_ON) {
    try {
      const cred = await signInWithEmailAndPassword(auth, key, password);
      const name = cred.user.displayName || key.split("@")[0];
      setDoc(doc(db, "users", cred.user.uid), { name, email: key, lastLogin: serverTimestamp() }, { merge: true }).catch(() => {});
      const session = { name, email: key };
      write(SESSION_KEY, session);
      return session;
    } catch (err) { throw friendly(err); }
  }
  const user = read(USERS_KEY, {})[key];
  if (!user || user.hash !== (await sha256(user.salt + password)))
    throw new Error("Wrong email or password.");
  const session = { name: user.name, email: key };
  write(SESSION_KEY, session);
  return session;
}

export default function AuthModal({ open, link, onClose, onAuthed }) {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(null);

  useEffect(() => {
    if (!open) return;
    setError(""); setDone(null);
    const esc = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open, onClose]);

  if (!open) return null;
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    if (mode === "register" && form.password.length < 6) return setError("Password must be at least 6 characters.");
    setBusy(true);
    try {
      const session = mode === "register" ? await register(form) : await login(form);
      onAuthed(session);
      setDone(session);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="auth-overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="auth-card" role="dialog" aria-modal="true" aria-label="Login or register">
        <span className="tape" />
        <button className="auth-x" onClick={onClose} aria-label="Close">×</button>

        {done ? (
          <div className="auth-done">
            <span className="script">Welcome,</span>
            <h3>{done.name}!</h3>
            <p>You're logged in. You can now view the project.</p>
            {link && <a className="buy-btn" href={link} target="_blank" rel="noopener noreferrer" onClick={onClose}>Open project ↗</a>}
          </div>
        ) : (
          <>
            <span className="script">{mode === "login" ? "Login" : "Register"}</span>
            <p className="auth-sub">Please {mode === "login" ? "log in" : "create an account"} to view the project.</p>
            <form onSubmit={submit}>
              {mode === "register" && (
                <label>Name<input required value={form.name} onChange={set("name")} autoComplete="name" /></label>
              )}
              <label>Email<input required type="email" value={form.email} onChange={set("email")} autoComplete="email" /></label>
              <label>Password<input required type="password" value={form.password} onChange={set("password")} autoComplete={mode === "login" ? "current-password" : "new-password"} /></label>
              {mode === "register" && <p className="auth-note">By registering, you agree that your name and email are stored to manage access to project links.</p>}
              {error && <p className="auth-error" role="alert">{error}</p>}
              <button className="primary-button" type="submit" disabled={busy}>
                {busy ? "Please wait..." : mode === "login" ? "Login" : "Create account"}
              </button>
            </form>
            <button className="auth-switch" onClick={() => { setMode(mode === "login" ? "register" : "login"); setError(""); }}>
              {mode === "login" ? "New here? Register" : "Already have an account? Login"}
            </button>
          </>
        )}
      </div>
    </div>
  );
}

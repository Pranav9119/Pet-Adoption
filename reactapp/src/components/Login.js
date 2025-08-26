import React, { useState } from "react";
import { login } from "../utils/api";
import "./auth.css";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [err, setErr] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);

  const handleChange = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    setErr("");
    login(form)
      .then(() => setLoggedIn(true))
      .catch(() => setErr("Invalid credentials."));
  };

  if (loggedIn)
    return <div className="auth-container"><div className="auth-card"><div className="success-msg">Logged in! (Implement routing/session handling)</div></div></div>;

  return (
    <div className="auth-container">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h2 className="auth-title">Welcome Back</h2>
        <div className="auth-subtitle">Sign in to continue</div>

        <div className="auth-field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" type="email" required />
        </div>

        <div className="auth-field">
          <label htmlFor="password">Password</label>
          <input id="password" name="password" value={form.password} onChange={handleChange} placeholder="Your password" type="password" required />
        </div>

        <div className="auth-actions">
          <button className="auth-btn" type="submit">Login</button>
          <div className="auth-meta">
            <span />
            <a className="auth-link" href="/register">Create account</a>
          </div>
          {err && <div className="error-msg">{err}</div>}
        </div>
      </form>
    </div>
  );
}

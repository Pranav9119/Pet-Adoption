import React, { useState } from "react";
import { register } from "../utils/api";
import "./auth.css";

export default function Register() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [success, setSuccess] = useState(false);
  const [err, setErr] = useState("");

  const handleChange = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    setErr("");
    register(form)
      .then(() => setSuccess(true))
      .catch(() => setErr("Registration failed. Try a different email."));
  };

  if (success)
    return (
      <div className="auth-container"><div className="auth-card">
        <div className="success-msg">
          Registration successful! You can now <a className="auth-link" href="/login">login</a>.
        </div>
      </div></div>
    );

  return (
    <div className="auth-container">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h2 className="auth-title">Create Account</h2>
        <div className="auth-subtitle">Join the community</div>

        <div className="auth-field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" required type="email" />
        </div>
        <div className="auth-field">
          <label htmlFor="password">Password</label>
          <input id="password" name="password" value={form.password} onChange={handleChange} placeholder="Create a password" type="password" required />
        </div>

        <div className="auth-actions">
          <button className="auth-btn" type="submit">Register</button>
          <div className="auth-meta">
            <span />
            <a className="auth-link" href="/login">I have an account</a>
          </div>
          {err && <div className="error-msg">{err}</div>}
        </div>
      </form>
    </div>
  );
}

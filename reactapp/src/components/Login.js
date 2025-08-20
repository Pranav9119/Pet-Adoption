import React, { useState } from "react";
import { login } from "../utils/api";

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
    return <div className="success-msg">Logged in! (Implement routing/session handling)</div>;

  return (
    <form className="login-form" onSubmit={handleSubmit}>
      <h2>Login</h2>
      <input
        name="email"
        value={form.email}
        onChange={handleChange}
        placeholder="Email"
        type="email"
        required
      />
      <input
        name="password"
        value={form.password}
        onChange={handleChange}
        placeholder="Password"
        type="password"
        required
      />
      <button type="submit">Login</button>
      {err && <div className="error-msg">{err}</div>}
    </form>
  );
}

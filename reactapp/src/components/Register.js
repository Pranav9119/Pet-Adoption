import React, { useState } from "react";
import { register } from "../utils/api";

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
      <div className="success-msg">
        Registration successful! You can now <a href="/login">login</a>.
      </div>
    );

  return (
    <form className="register-form" onSubmit={handleSubmit}>
      <h2>Register</h2>
      <input
        name="email"
        value={form.email}
        onChange={handleChange}
        placeholder="Email"
        required
        type="email"
      />
      <input
        name="password"
        value={form.password}
        onChange={handleChange}
        placeholder="Password"
        type="password"
        required
      />
      <button type="submit">Register</button>
      {err && <div className="error-msg">{err}</div>}
    </form>
  );
}

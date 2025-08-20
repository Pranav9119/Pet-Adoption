import React, { useState } from "react";
import { submitAdoptionRequest } from "../utils/api";

export default function AdoptionRequestForm({ petId, onSuccess }) {
  const [form, setForm] = useState({
    name: "", email: "", phone: "", message: ""
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    setLoading(true);
    setError("");
    submitAdoptionRequest({ ...form, petId })
      .then(() => {
        setSuccess(true);
        if (onSuccess) onSuccess();
      })
      .catch(() => setError("Submission failed. Please try again."))
      .finally(() => setLoading(false));
  };

  if (success)
    return <div className="success-msg">Request submitted! Thank you.<br/>
      {onSuccess && <button type="button" onClick={onSuccess}>Close</button>}
    </div>;

  return (
    <form onSubmit={handleSubmit} className="adoption-form">
      <input required name="name" value={form.name} placeholder="Your Name"
        onChange={handleChange} disabled={loading} />
      <input required name="email" value={form.email} placeholder="Email"
        type="email" onChange={handleChange} disabled={loading} />
      <input name="phone" value={form.phone} placeholder="Phone"
        onChange={handleChange} disabled={loading} />
      <textarea name="message" value={form.message}
        placeholder="Why do you want to adopt?" onChange={handleChange}
        disabled={loading} />
      <button type="submit" disabled={loading}>
        {loading ? "Submitting..." : "Submit"}
      </button>
      {error && <div className="error-msg">{error}</div>}
    </form>
  );
}

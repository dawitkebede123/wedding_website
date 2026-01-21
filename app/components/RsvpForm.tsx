"use client";

import { useState } from "react";

type Status = "Will attend with joy" | "Regretfully cannot attend";

export default function RsvpForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("Will attend with joy");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setMessage("");

    try {
      const response = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, status }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || "Failed to save RSVP.");
      }

      setMessage("Thank you! Your RSVP has been saved.");
      setName("");
      setEmail("");
      setStatus("Will attend with joy");
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Something went wrong."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="rsvp-form" onSubmit={handleSubmit}>
      <input
        type="text"
        name="name"
        placeholder="Full name"
        value={name}
        onChange={(event) => setName(event.target.value)}
        required
      />
      <input
        type="email"
        name="email"
        placeholder="Email address"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        required
      />
      <select
        name="status"
        value={status}
        onChange={(event) => setStatus(event.target.value as Status)}
      >
        <option>Will attend with joy</option>
        <option>Regretfully cannot attend</option>
      </select>
      <button type="submit" disabled={submitting}>
        {submitting ? "Saving..." : "Send RSVP"}
      </button>
      {message ? <p className="rsvp-status">{message}</p> : null}
    </form>
  );
}


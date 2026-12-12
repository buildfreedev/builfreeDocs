"use client";

import { useState } from "react";

// The form runs in the browser, so it talks to YOUR route (/api/contact), never to BuildFree.
export default function ContactForm() {
  const [status, setStatus] = useState("");

  async function send(event) {
    event.preventDefault();
    const form = event.target;
    setStatus("Sending…");
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(form))),
    });
    const body = await res.json();
    if (body.success) form.reset();
    setStatus(body.success ? "Thank you! We got your message." : body.message || "Something went wrong.");
  }

  return (
    <form onSubmit={send} style={{ display: "flex", flexDirection: "column", gap: 8, maxWidth: 400, marginTop: 32 }}>
      <h2>Contact us</h2>
      <input name="name" placeholder="Your name" required />
      <input name="email" type="email" placeholder="Email" required />
      <textarea name="message" placeholder="Message" rows={4} required />
      <button type="submit">Send</button>
      <p>{status}</p>
    </form>
  );
}

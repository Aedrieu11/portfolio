"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { profile } from "@/data/profile";

// Optional: set NEXT_PUBLIC_FORM_ENDPOINT to a form service URL to send from the page.
const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

export default function ContactForm() {
  const [status, setStatus] = useState("");
  const ready = Boolean(endpoint || profile.email);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    if (!endpoint) {
      const subject = encodeURIComponent(`Portfolio message from ${data.get("name")}`);
      const body = encodeURIComponent(`${data.get("message")}\n\nReply to: ${data.get("email")}`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setStatus("Your email app should open. Press send there to deliver the message.");
      return;
    }

    setStatus("Sending…");
    try {
      const res = await fetch(endpoint, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus("Message sent.");
    } catch {
      setStatus("The message didn't send. Please try again or use email.");
    }
  }

  return (
    <form onSubmit={submit} className="card space-y-4">
      <label className="block text-sm">Name<input className="field mt-1" name="name" required /></label>
      <label className="block text-sm">Email<input className="field mt-1" name="email" type="email" required /></label>
      <label className="block text-sm">Message<textarea className="field mt-1" name="message" rows={5} required /></label>
      <button className={`btn btn-primary ${ready ? "" : "btn-off"}`} disabled={!ready}>
        <Send size={16} aria-hidden /> Send message
      </button>
      <p role="status" className="text-sm text-muted">{ready ? status : "The contact form is coming soon."}</p>
    </form>
  );
}

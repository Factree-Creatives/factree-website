"use client";

import { useState } from "react";
import { categories, contact } from "@/data/content";

/** For now the form opens the visitor's email app with everything filled in, addressed to sales@. */
export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const needs = f.getAll("need").join(", ") || "Not sure yet";
    const body = [
      `Name: ${f.get("name")}`,
      `Email: ${f.get("email")}`,
      `Company: ${f.get("company") || "-"}`,
      `Looking for: ${needs}`,
      "",
      String(f.get("message") || ""),
    ].join("\n");
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(`Enquiry from ${f.get("name")}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <form className="form" onSubmit={submit}>
      <div className="formRow">
        <label>
          Name
          <input name="name" required autoComplete="name" placeholder="Your name" />
        </label>
        <label>
          Email
          <input name="email" type="email" required autoComplete="email" placeholder="you@company.com" />
        </label>
      </div>
      <label>
        Company
        <input name="company" autoComplete="organization" placeholder="Company name" />
      </label>
      <fieldset>
        <legend>What do you need?</legend>
        <div className="needs">
          {[...categories.map((c) => c.name), "Not sure yet"].map((n) => (
            <label key={n} className="need">
              <input type="checkbox" name="need" value={n} />
              <span>{n}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <label>
        Tell us about it
        <textarea name="message" rows={5} placeholder="Brief, timeline, budget" />
      </label>
      <button type="submit" className="send">
        Send
      </button>
      {sent && <p className="formNote">Your email app should open with the message ready. If it doesn’t, write to {contact.email}.</p>}
    </form>
  );
}

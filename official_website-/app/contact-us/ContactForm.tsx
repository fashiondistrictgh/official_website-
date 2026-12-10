"use client";

import { useState, type FormEvent } from "react";
import { Arrow } from "../components/Hero";
import { site } from "../lib/site";

const field =
  "peer w-full border-0 border-b border-ink/20 bg-transparent px-0 pb-3 pt-6 text-[16px] text-ink placeholder-transparent transition-colors focus:border-ink focus:outline-none focus:ring-0";
const label =
  "pointer-events-none absolute left-0 top-6 text-[15px] text-stone transition-all duration-300 peer-focus:top-0 peer-focus:text-[11px] peer-focus:uppercase peer-focus:tracking-[0.18em] peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-[11px] peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:tracking-[0.18em]";

export default function ContactForm() {
  const [opened, setOpened] = useState(false);

  // There is no mail server behind the site, so the message is handed to the
  // visitor's own email app, addressed and ready to send.
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const body = [message, "", name, email, phone].filter((l, i) => i < 2 || l).join("\n");
    const subject = `Website enquiry from ${name}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-8">
      <div className="grid gap-8 sm:grid-cols-2">
        <div className="relative">
          <input id="name" name="name" required autoComplete="name" placeholder="Your name" className={field} />
          <label htmlFor="name" className={label}>Your name</label>
        </div>
        <div className="relative">
          <input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="Phone" className={field} />
          <label htmlFor="phone" className={label}>Phone (optional)</label>
        </div>
      </div>
      <div className="relative">
        <input id="email" name="email" type="email" required autoComplete="email" placeholder="Email" className={field} />
        <label htmlFor="email" className={label}>Your email</label>
      </div>
      <div className="relative">
        <textarea id="message" name="message" required rows={5} placeholder="Message" className={`${field} resize-none`} />
        <label htmlFor="message" className={label}>Your message</label>
      </div>

      <div className="flex flex-col gap-5 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" className="btn bg-ink text-paper hover:bg-gold-deep">
          Send Message
          <Arrow />
        </button>
        <p className="text-[13px] text-stone" aria-live="polite">
          {opened
            ? "Your email app should now be open with your message ready to send."
            : "This opens your email app with your message filled in."}
        </p>
      </div>
    </form>
  );
}

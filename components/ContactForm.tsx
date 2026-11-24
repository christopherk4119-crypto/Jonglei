"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/lib/site";

// REPLACE WITH YOUR FORM ENDPOINT
// e.g. "https://formspree.io/f/xxxxxxxx" (free Formspree plan is fine for this form).
// While empty, submitting opens the visitor's email app with the message pre-filled.
const FORM_ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "";

type Errors = Partial<Record<"name" | "email" | "phone" | "message", string>>;

export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [firstName, setFirstName] = useState("");

  function validate(fd: FormData): Errors {
    const e: Errors = {};
    const name = String(fd.get("name") ?? "").trim();
    const email = String(fd.get("email") ?? "").trim();
    const phone = String(fd.get("phone") ?? "").trim();
    const message = String(fd.get("message") ?? "").trim();
    if (!name) e.name = "Please tell me your name.";
    if (!email) e.email = "I'll need an email to reply to you.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "That email doesn't look quite right.";
    if (phone && phone.replace(/\D/g, "").length < 10) e.phone = "Please include the area code (10 digits).";
    if (!message) e.message = "Add a quick note so I know how I can help.";
    return e;
  }

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const fd = new FormData(form);
    const e = validate(fd);
    setErrors(e);
    if (Object.keys(e).length) {
      const first = form.querySelector<HTMLElement>(`[name="${Object.keys(e)[0]}"]`);
      first?.focus();
      return;
    }
    const name = String(fd.get("name")).trim();
    setFirstName(name.split(/\s+/)[0]);

    if (!FORM_ENDPOINT) {
      const body = [
        `Name: ${name}`,
        `Email: ${fd.get("email")}`,
        `Phone: ${fd.get("phone") || "-"}`,
        `Service: ${fd.get("service")}`,
        "",
        String(fd.get("message")),
      ].join("\n");
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
        `Website enquiry from ${name}`,
      )}&body=${encodeURIComponent(body)}`;
      setStatus("sent");
      form.reset();
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: fd,
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="rounded-xl bg-cream p-8 text-forest shadow-soft">
        <p className="font-serif text-3xl font-semibold">Thank you{firstName ? `, ${firstName}` : ""}!</p>
        <p className="mt-3 text-forest/80">
          Your message is on its way to me. I&rsquo;ll reply by email as soon as I can. If you&rsquo;re ready to pick
          a time, you can book directly on Vagaro.
        </p>
        <p className="mt-3 font-serif text-xl italic">&mdash; {site.owner.firstName}</p>
        <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn-primary mt-6">
          Book Now <span className="sr-only">(opens Vagaro in a new tab)</span>
        </a>
      </div>
    );
  }

  const field =
    "mt-1.5 block min-h-[52px] w-full rounded-[10px] border bg-white px-4 py-3 text-base text-forest placeholder:text-forest/40 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/40";
  const ok = "border-forest/20";
  const bad = "border-red-700";
  const label = "block text-[15px] font-semibold text-forest";
  const err = (k: keyof Errors) =>
    errors[k] ? (
      <p id={`${k}-error`} className="mt-1.5 text-sm font-medium text-red-800">
        {errors[k]}
      </p>
    ) : null;
  const aria = (k: keyof Errors) => ({
    "aria-invalid": !!errors[k],
    "aria-describedby": errors[k] ? `${k}-error` : undefined,
  });

  return (
    <form noValidate onSubmit={onSubmit} className="rounded-xl bg-cream p-6 text-forest shadow-soft sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="name" className={label}>
            Name
          </label>
          <input id="name" name="name" autoComplete="name" className={`${field} ${errors.name ? bad : ok}`} {...aria("name")} />
          {err("name")}
        </div>
        <div>
          <label htmlFor="email" className={label}>
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            className={`${field} ${errors.email ? bad : ok}`}
            {...aria("email")}
          />
          {err("email")}
        </div>
        <div>
          <label htmlFor="phone" className={label}>
            Phone <span className="font-normal text-forest/60">(optional)</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="403-555-1234"
            className={`${field} ${errors.phone ? bad : ok}`}
            {...aria("phone")}
          />
          {err("phone")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="service" className={label}>
            Preferred service
          </label>
          <select id="service" name="service" defaultValue="Not sure yet" className={`${field} ${ok}`}>
            <option>Not sure yet</option>
            {site.services.map((s) => (
              <option key={s.id}>{s.name}</option>
            ))}
            <option>Other</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className={label}>
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            placeholder="Questions, what you'd like to focus on, anything I should know…"
            className={`${field} ${errors.message ? bad : ok}`}
            {...aria("message")}
          />
          {err("message")}
        </div>
      </div>

      {status === "error" && (
        <p role="alert" className="mt-5 rounded-lg bg-red-50 p-3 text-sm text-red-800">
          Sorry, something went wrong sending that. Please email me directly at{" "}
          <a className="font-semibold underline" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          .
        </p>
      )}

      <button type="submit" disabled={status === "sending"} className="btn-primary mt-6 w-full text-lg disabled:opacity-60">
        {status === "sending" ? "Sending…" : `Send My Message to ${site.owner.firstName}`}
      </button>
      <p className="mt-3 text-center text-sm text-forest/60">
        Want to book right away? Use the Book Now button. It&rsquo;s the quickest way.
      </p>
    </form>
  );
}

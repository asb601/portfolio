"use client";

import { useState } from "react";

type Status = "idle" | "sending" | "sent" | "error";

const EMAIL = "asb.bharath601@gmail.com";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");

  const onChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm({ ...form, [e.target.name]: e.target.value });

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY,
          subject: `Portfolio message from ${form.name}`,
          ...form,
        }),
      });
      const data = await res.json();
      if (!data.success) throw new Error("failed");
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="contact">
      <div className="wrap contact__inner">
        <div className="contact__pitch">
          <p className="label">04 · Contact</p>
          <h2 className="contact__title">Hiring for an <em>AI backend</em> role?</h2>
          <p>
            Send me the role and a little context, and I&apos;ll reply by
            email with what I&apos;d bring to it.
          </p>
          <a className="contact__email" href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </div>

        <form className="form" onSubmit={onSubmit}>
          <div className="form__row">
            <label>
              Name
              <input name="name" value={form.name} onChange={onChange} required autoComplete="name" />
            </label>
            <label>
              Email
              <input type="email" name="email" value={form.email} onChange={onChange} required autoComplete="email" />
            </label>
          </div>
          <label>
            Message
            <textarea name="message" value={form.message} onChange={onChange} required rows={5} />
          </label>
          <div className="form__foot">
            <button className="btn btn--solid" type="submit" disabled={status === "sending"}>
              {status === "sending" ? "Sending…" : "Send message"}
            </button>
            <p className="form__status" aria-live="polite">
              {status === "sent" && "Message sent. I'll reply by email."}
              {status === "error" && `Message not sent. Email me at ${EMAIL} instead.`}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}

"use client";

import { FormEvent, useState } from "react";
import { site, whatsappLink } from "@/lib/site";

type Fields = {
  name: string;
  phone: string;
  email: string;
  delivery: string;
  message: string;
};

const empty: Fields = {
  name: "",
  phone: "",
  email: "",
  delivery: "",
  message: "",
};

function compose(fields: Fields, brand: string) {
  return `Hello, ${brand}.

Name: ${fields.name}
Phone: ${fields.phone}
Email: ${fields.email}
Expected month: ${fields.delivery || "Not shared"}

${fields.message}`;
}

export function ContactForm({ brand = "The Hills by Moby" }: { brand?: string }) {
  const [fields, setFields] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [note, setNote] = useState("");
  const [ready, setReady] = useState("");
  const [copied, setCopied] = useState(false);

  function update(key: keyof Fields, value: string) {
    setFields((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  function validate(values: Fields) {
    const next: Partial<Record<keyof Fields, string>> = {};
    if (values.name.trim().length < 2) next.name = "Please share your name.";
    if (values.phone.replace(/\D/g, "").length < 8) next.phone = "Please share a phone number we can reach.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = "Please share a valid email address.";
    }
    if (values.message.trim().length < 10) next.message = "A few words more will help us understand.";
    return next;
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = validate(fields);
    setErrors(next);
    setCopied(false);
    if (Object.keys(next).length) {
      setNote("");
      setReady("");
      const first = (["name", "phone", "email", "message"] as const).find((key) => next[key]);
      if (first) document.getElementById(first)?.focus();
      return;
    }

    const text = compose(fields, brand);
    const wa = whatsappLink(text);
    if (wa) {
      const opened = window.open(wa, "_blank", "noopener,noreferrer");
      setReady(text);
      setNote(
        opened
          ? "WhatsApp is opening with your note. If it did not, use the link below."
          : "Your note is ready. If a new window did not open, use the link below.",
      );
      return;
    }

    if (site.email) {
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
        `A note for ${brand}`,
      )}&body=${encodeURIComponent(text)}`;
      setReady(text);
      setNote("Your email app should open with this note.");
      return;
    }

    setReady(text);
    setNote("Your note is ready. Copy it and keep it with you.");
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(ready);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  const canHandoff = Boolean(site.whatsapp || site.email);
  const fieldClass =
    "w-full max-w-full border-b border-plum/30 bg-transparent py-3 text-base text-plum outline-none transition-colors placeholder:text-plum/40 focus:border-sage";

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-7">
      <Field label="Name" error={errors.name} htmlFor="name">
        <input
          id="name"
          name="name"
          autoComplete="name"
          value={fields.name}
          onChange={(event) => update("name", event.target.value)}
          className={fieldClass}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "name-error" : undefined}
          required
        />
      </Field>
      <Field label="Phone number" error={errors.phone} htmlFor="phone">
        <input
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          value={fields.phone}
          onChange={(event) => update("phone", event.target.value)}
          className={fieldClass}
          aria-invalid={Boolean(errors.phone)}
          aria-describedby={errors.phone ? "phone-error" : undefined}
          required
        />
      </Field>
      <Field label="Email" error={errors.email} htmlFor="email">
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          value={fields.email}
          onChange={(event) => update("email", event.target.value)}
          className={fieldClass}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
          required
        />
      </Field>
      <Field label="Expected month (optional)" htmlFor="delivery">
        <input
          id="delivery"
          name="delivery"
          type="month"
          value={fields.delivery}
          onChange={(event) => update("delivery", event.target.value)}
          className={fieldClass}
        />
      </Field>
      <Field label="Message" error={errors.message} htmlFor="message">
        <textarea
          id="message"
          name="message"
          rows={5}
          value={fields.message}
          onChange={(event) => update("message", event.target.value)}
          className={`${fieldClass} resize-y`}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          required
        />
      </Field>
      <button
        type="submit"
        className="inline-flex min-h-11 items-center rounded-full bg-sage px-8 text-[0.72rem] font-medium uppercase tracking-[0.18em] text-linen transition duration-300 hover:brightness-95"
      >
        {canHandoff ? "Send a note" : "Prepare your note"}
      </button>

      {note ? (
        <div className="border border-sage/40 p-5" role="status">
          <p className="text-sm leading-relaxed">{note}</p>
          {site.whatsapp && ready ? (
            <a
              href={whatsappLink(ready)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex text-[0.72rem] uppercase tracking-[0.18em] text-sage"
            >
              Open WhatsApp
            </a>
          ) : null}
          {ready ? (
            <button
              type="button"
              onClick={copy}
              className="mt-4 block text-[0.72rem] uppercase tracking-[0.18em] text-sage"
            >
              {copied ? "Copied" : "Copy your note"}
            </button>
          ) : null}
        </div>
      ) : null}
    </form>
  );
}

function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="text-[0.68rem] uppercase tracking-[0.22em] text-sage">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${htmlFor}-error`} className="mt-2 text-sm text-rose" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

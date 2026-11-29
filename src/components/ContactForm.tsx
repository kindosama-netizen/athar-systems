"use client";

import { FormEvent, useState } from "react";
import { site } from "@/lib/site";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const company = String(data.get("company") || "").trim();
    const need = String(data.get("need") || "").trim();
    const message = String(data.get("message") || "").trim();

    const text = [
      `New inquiry from Athar Systems website`,
      `Name: ${name}`,
      `Email: ${email}`,
      `Company: ${company || "-"}`,
      `Need: ${need}`,
      `Message: ${message}`,
    ].join("\n");

    const wa = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
    window.open(wa, "_blank", "noopener,noreferrer");
    setSent(true);
  }

  return (
    <form
      onSubmit={onSubmit}
      className="border border-[var(--athar-gray-light)] bg-white p-6 shadow-[0_20px_50px_-40px_rgba(10,10,10,0.35)] md:p-8"
    >
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Name" name="name" required />
        <Field label="Email" name="email" type="email" required />
      </div>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <Field label="Company" name="company" />
        <label className="block">
          <span className="mb-2 block font-[family-name:var(--font-manrope)] text-xs font-bold tracking-[0.08em] text-[var(--athar-gray)] uppercase">
            What do you need?
          </span>
          <select
            name="need"
            required
            className="w-full rounded-[var(--radius-sm)] border border-[var(--athar-gray-light)] bg-white px-3 py-3 text-sm outline-none focus:border-[var(--athar-teal)]"
            defaultValue="Business Website"
          >
            <option>Business Website</option>
            <option>Ops / ERP System</option>
            <option>Custom Application</option>
            <option>Automation</option>
            <option>Not sure yet</option>
          </select>
        </label>
      </div>
      <label className="mt-4 block">
        <span className="mb-2 block font-[family-name:var(--font-manrope)] text-xs font-bold tracking-[0.08em] text-[var(--athar-gray)] uppercase">
          Message
        </span>
        <textarea
          name="message"
          required
          rows={5}
          className="w-full rounded-[var(--radius-sm)] border border-[var(--athar-gray-light)] bg-white px-3 py-3 text-sm outline-none focus:border-[var(--athar-teal)]"
          placeholder="Tell us briefly about your project..."
        />
      </label>

      <button
        type="submit"
        className="mt-6 inline-flex items-center justify-center rounded-[var(--radius-sm)] bg-[var(--athar-teal)] px-5 py-3 font-[family-name:var(--font-manrope)] text-sm font-bold text-white transition-colors hover:bg-[var(--athar-teal-soft)] hover:text-[var(--athar-black)]"
      >
        Send via WhatsApp
      </button>

      {sent ? (
        <p className="mt-4 text-sm text-[var(--athar-teal)]">
          WhatsApp opened with your message. If it did not open, contact us directly.
        </p>
      ) : null}
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="mb-2 block font-[family-name:var(--font-manrope)] text-xs font-bold tracking-[0.08em] text-[var(--athar-gray)] uppercase">
        {label}
      </span>
      <input
        name={name}
        type={type}
        required={required}
        className="w-full rounded-[var(--radius-sm)] border border-[var(--athar-gray-light)] bg-white px-3 py-3 text-sm outline-none focus:border-[var(--athar-teal)]"
      />
    </label>
  );
}

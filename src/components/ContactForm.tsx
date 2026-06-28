"use client";

import { useState, FormEvent } from "react";

const inquiryTypes = [
  "General questions",
  "Destination suggestions",
  "Partnership inquiries",
  "Work stay traveler support",
  "Host/property listing inquiries",
  "Media or press inquiries",
];

interface ContactFormProps {
  defaultInquiryType?: string;
}

export default function ContactForm({ defaultInquiryType = "" }: ContactFormProps) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    inquiryType: defaultInquiryType,
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validate() {
    const next: Record<string, string> = {};
    if (!form.name.trim()) next.name = "Name is required.";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "Valid email is required.";
    }
    if (!form.inquiryType) next.inquiryType = "Please select an inquiry type.";
    if (!form.message.trim()) next.message = "Message is required.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-forest-200 bg-forest-50 p-8 text-center" role="status">
        <h3 className="font-display text-xl font-semibold text-forest-700">
          Message Sent
        </h3>
        <p className="mt-2 text-sm text-stone-600">
          Thank you for reaching out. We&apos;ll respond as soon as possible.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div>
        <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium text-stone-700">
          Name
        </label>
        <input
          id="contact-name"
          type="text"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full rounded-xl border border-stone-200 px-4 py-3 text-sm focus:border-ocean-400 focus:outline-none focus:ring-2 focus:ring-ocean-100"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "contact-name-error" : undefined}
        />
        {errors.name && (
          <p id="contact-name-error" className="mt-1 text-xs text-sunset-600" role="alert">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium text-stone-700">
          Email
        </label>
        <input
          id="contact-email"
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="w-full rounded-xl border border-stone-200 px-4 py-3 text-sm focus:border-ocean-400 focus:outline-none focus:ring-2 focus:ring-ocean-100"
          aria-invalid={!!errors.email}
        />
        {errors.email && (
          <p className="mt-1 text-xs text-sunset-600" role="alert">{errors.email}</p>
        )}
      </div>

      <div>
        <label htmlFor="contact-type" className="mb-1.5 block text-sm font-medium text-stone-700">
          Inquiry type
        </label>
        <select
          id="contact-type"
          value={form.inquiryType}
          onChange={(e) => setForm({ ...form, inquiryType: e.target.value })}
          className="w-full rounded-xl border border-stone-200 px-4 py-3 text-sm focus:border-ocean-400 focus:outline-none focus:ring-2 focus:ring-ocean-100"
          aria-invalid={!!errors.inquiryType}
        >
          <option value="">Select an inquiry type</option>
          {inquiryTypes.map((type) => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>
        {errors.inquiryType && (
          <p className="mt-1 text-xs text-sunset-600" role="alert">{errors.inquiryType}</p>
        )}
      </div>

      <div>
        <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium text-stone-700">
          Message
        </label>
        <textarea
          id="contact-message"
          rows={5}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="w-full rounded-xl border border-stone-200 px-4 py-3 text-sm focus:border-ocean-400 focus:outline-none focus:ring-2 focus:ring-ocean-100"
          aria-invalid={!!errors.message}
        />
        {errors.message && (
          <p className="mt-1 text-xs text-sunset-600" role="alert">{errors.message}</p>
        )}
      </div>

      <button type="submit" className="btn-primary w-full sm:w-auto">
        Contact Us
      </button>
    </form>
  );
}

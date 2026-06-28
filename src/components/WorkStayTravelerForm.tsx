"use client";

import { useState, FormEvent } from "react";

export default function WorkStayTravelerForm() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    preferredLocations: "",
    travelDates: "",
    stayLength: "",
    skills: "",
    workType: "",
    accommodation: "",
    message: "",
    consent: false,
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validate() {
    const next: Record<string, string> = {};
    if (!form.fullName.trim()) next.fullName = "Full name is required.";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "Valid email is required.";
    }
    if (!form.consent) next.consent = "You must acknowledge the disclaimer.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  }

  const inputClass =
    "w-full rounded-xl border border-stone-200 px-4 py-3 text-sm focus:border-ocean-400 focus:outline-none focus:ring-2 focus:ring-ocean-100";

  if (submitted) {
    return (
      <div className="rounded-2xl border border-forest-200 bg-forest-50 p-8 text-center" role="status">
        <h3 className="font-display text-xl font-semibold text-forest-700">
          You&apos;re on the List
        </h3>
        <p className="mt-2 text-sm text-stone-600">
          Thank you for signing up. We&apos;ll share work stay opportunities as they become available.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="traveler-name" className="mb-1.5 block text-sm font-medium text-stone-700">
            Full name *
          </label>
          <input id="traveler-name" type="text" value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            className={inputClass} aria-invalid={!!errors.fullName} />
          {errors.fullName && <p className="mt-1 text-xs text-sunset-600" role="alert">{errors.fullName}</p>}
        </div>
        <div>
          <label htmlFor="traveler-email" className="mb-1.5 block text-sm font-medium text-stone-700">
            Email *
          </label>
          <input id="traveler-email" type="email" value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className={inputClass} aria-invalid={!!errors.email} />
          {errors.email && <p className="mt-1 text-xs text-sunset-600" role="alert">{errors.email}</p>}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="traveler-phone" className="mb-1.5 block text-sm font-medium text-stone-700">
            Phone (optional)
          </label>
          <input id="traveler-phone" type="tel" value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })} className={inputClass} />
        </div>
        <div>
          <label htmlFor="traveler-locations" className="mb-1.5 block text-sm font-medium text-stone-700">
            Preferred locations
          </label>
          <input id="traveler-locations" type="text" value={form.preferredLocations}
            onChange={(e) => setForm({ ...form, preferredLocations: e.target.value })} className={inputClass} />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="traveler-dates" className="mb-1.5 block text-sm font-medium text-stone-700">
            Travel dates
          </label>
          <input id="traveler-dates" type="text" value={form.travelDates}
            onChange={(e) => setForm({ ...form, travelDates: e.target.value })}
            placeholder="e.g. March–June 2026" className={inputClass} />
        </div>
        <div>
          <label htmlFor="traveler-length" className="mb-1.5 block text-sm font-medium text-stone-700">
            Desired length of stay
          </label>
          <input id="traveler-length" type="text" value={form.stayLength}
            onChange={(e) => setForm({ ...form, stayLength: e.target.value })}
            placeholder="e.g. 2–4 weeks" className={inputClass} />
        </div>
      </div>

      <div>
        <label htmlFor="traveler-skills" className="mb-1.5 block text-sm font-medium text-stone-700">
          Skills or experience
        </label>
        <textarea id="traveler-skills" rows={3} value={form.skills}
          onChange={(e) => setForm({ ...form, skills: e.target.value })} className={inputClass} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="traveler-work-type" className="mb-1.5 block text-sm font-medium text-stone-700">
            Type of work interested in
          </label>
          <input id="traveler-work-type" type="text" value={form.workType}
            onChange={(e) => setForm({ ...form, workType: e.target.value })} className={inputClass} />
        </div>
        <div>
          <label htmlFor="traveler-accommodation" className="mb-1.5 block text-sm font-medium text-stone-700">
            Accommodation needs
          </label>
          <input id="traveler-accommodation" type="text" value={form.accommodation}
            onChange={(e) => setForm({ ...form, accommodation: e.target.value })} className={inputClass} />
        </div>
      </div>

      <div>
        <label htmlFor="traveler-message" className="mb-1.5 block text-sm font-medium text-stone-700">
          Short message
        </label>
        <textarea id="traveler-message" rows={4} value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })} className={inputClass} />
      </div>

      <div className="flex items-start gap-3">
        <input id="traveler-consent" type="checkbox" checked={form.consent}
          onChange={(e) => setForm({ ...form, consent: e.target.checked })}
          className="mt-1 h-4 w-4 rounded border-stone-300 text-ocean-600 focus:ring-ocean-500" />
        <label htmlFor="traveler-consent" className="text-sm text-stone-600">
          I understand this website provides informational listings and does not guarantee placement or employment. *
        </label>
      </div>
      {errors.consent && <p className="text-xs text-sunset-600" role="alert">{errors.consent}</p>}

      <button type="submit" className="btn-primary">
        Join Work Stay Interest List
      </button>
    </form>
  );
}

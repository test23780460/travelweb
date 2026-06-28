"use client";

import { useState, FormEvent } from "react";

const propertyTypes = [
  "Farm", "Eco-retreat", "Hostel", "Ranch", "Homestead",
  "Garden", "Lodge", "Creative space", "Camp", "Community project", "Other",
];

const listingTiers = [
  "Basic Listing",
  "Featured Listing",
  "Premium Partner Listing",
];

export default function WorkStayHostForm() {
  const [form, setForm] = useState({
    hostName: "",
    email: "",
    phone: "",
    propertyName: "",
    propertyLocation: "",
    propertyType: "",
    website: "",
    description: "",
    workNeeded: "",
    skillsPreferred: "",
    stayLength: "",
    accommodation: "",
    meals: "",
    availability: "",
    houseRules: "",
    safetyNotes: "",
    travelerRequirements: "",
    listingTier: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validate() {
    const next: Record<string, string> = {};
    if (!form.hostName.trim()) next.hostName = "Name is required.";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "Valid email is required.";
    }
    if (!form.propertyName.trim()) next.propertyName = "Property name is required.";
    if (!form.propertyLocation.trim()) next.propertyLocation = "Location is required.";
    if (!form.description.trim()) next.description = "Description is required.";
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
          Submission Received
        </h3>
        <p className="mt-2 text-sm text-stone-600">
          Thank you for submitting your property. Our team will review your listing and contact you with next steps.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="host-name" className="mb-1.5 block text-sm font-medium text-stone-700">
            Host/property owner name *
          </label>
          <input id="host-name" type="text" value={form.hostName}
            onChange={(e) => setForm({ ...form, hostName: e.target.value })}
            className={inputClass} aria-invalid={!!errors.hostName} />
          {errors.hostName && <p className="mt-1 text-xs text-sunset-600" role="alert">{errors.hostName}</p>}
        </div>
        <div>
          <label htmlFor="host-email" className="mb-1.5 block text-sm font-medium text-stone-700">
            Email *
          </label>
          <input id="host-email" type="email" value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className={inputClass} aria-invalid={!!errors.email} />
          {errors.email && <p className="mt-1 text-xs text-sunset-600" role="alert">{errors.email}</p>}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="host-phone" className="mb-1.5 block text-sm font-medium text-stone-700">
            Phone (optional)
          </label>
          <input id="host-phone" type="tel" value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })} className={inputClass} />
        </div>
        <div>
          <label htmlFor="host-website" className="mb-1.5 block text-sm font-medium text-stone-700">
            Website or social link (optional)
          </label>
          <input id="host-website" type="url" value={form.website}
            onChange={(e) => setForm({ ...form, website: e.target.value })} className={inputClass} />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="host-property-name" className="mb-1.5 block text-sm font-medium text-stone-700">
            Property name *
          </label>
          <input id="host-property-name" type="text" value={form.propertyName}
            onChange={(e) => setForm({ ...form, propertyName: e.target.value })}
            className={inputClass} aria-invalid={!!errors.propertyName} />
          {errors.propertyName && <p className="mt-1 text-xs text-sunset-600" role="alert">{errors.propertyName}</p>}
        </div>
        <div>
          <label htmlFor="host-location" className="mb-1.5 block text-sm font-medium text-stone-700">
            Property location *
          </label>
          <input id="host-location" type="text" value={form.propertyLocation}
            onChange={(e) => setForm({ ...form, propertyLocation: e.target.value })}
            className={inputClass} aria-invalid={!!errors.propertyLocation} />
          {errors.propertyLocation && <p className="mt-1 text-xs text-sunset-600" role="alert">{errors.propertyLocation}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="host-property-type" className="mb-1.5 block text-sm font-medium text-stone-700">
          Property type
        </label>
        <select id="host-property-type" value={form.propertyType}
          onChange={(e) => setForm({ ...form, propertyType: e.target.value })} className={inputClass}>
          <option value="">Select property type</option>
          {propertyTypes.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>

      <div>
        <label htmlFor="host-description" className="mb-1.5 block text-sm font-medium text-stone-700">
          Description of property *
        </label>
        <textarea id="host-description" rows={4} value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className={inputClass} aria-invalid={!!errors.description} />
        {errors.description && <p className="mt-1 text-xs text-sunset-600" role="alert">{errors.description}</p>}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="host-work" className="mb-1.5 block text-sm font-medium text-stone-700">
            Type of work needed
          </label>
          <input id="host-work" type="text" value={form.workNeeded}
            onChange={(e) => setForm({ ...form, workNeeded: e.target.value })} className={inputClass} />
        </div>
        <div>
          <label htmlFor="host-skills" className="mb-1.5 block text-sm font-medium text-stone-700">
            Skills preferred
          </label>
          <input id="host-skills" type="text" value={form.skillsPreferred}
            onChange={(e) => setForm({ ...form, skillsPreferred: e.target.value })} className={inputClass} />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <div>
          <label htmlFor="host-stay-length" className="mb-1.5 block text-sm font-medium text-stone-700">
            Stay length available
          </label>
          <input id="host-stay-length" type="text" value={form.stayLength}
            onChange={(e) => setForm({ ...form, stayLength: e.target.value })} className={inputClass} />
        </div>
        <div>
          <label htmlFor="host-accommodation" className="mb-1.5 block text-sm font-medium text-stone-700">
            Accommodation provided
          </label>
          <input id="host-accommodation" type="text" value={form.accommodation}
            onChange={(e) => setForm({ ...form, accommodation: e.target.value })} className={inputClass} />
        </div>
        <div>
          <label htmlFor="host-meals" className="mb-1.5 block text-sm font-medium text-stone-700">
            Meals provided
          </label>
          <input id="host-meals" type="text" value={form.meals}
            onChange={(e) => setForm({ ...form, meals: e.target.value })} className={inputClass} />
        </div>
      </div>

      <div>
        <label htmlFor="host-availability" className="mb-1.5 block text-sm font-medium text-stone-700">
          Availability dates
        </label>
        <input id="host-availability" type="text" value={form.availability}
          onChange={(e) => setForm({ ...form, availability: e.target.value })}
          placeholder="e.g. Year-round, or March–October" className={inputClass} />
      </div>

      <div>
        <label htmlFor="host-photos" className="mb-1.5 block text-sm font-medium text-stone-700">
          Photos
        </label>
        <div className="rounded-xl border-2 border-dashed border-stone-200 bg-sand-50 px-4 py-8 text-center text-sm text-stone-500">
          Photo upload will be available after listing review. You may share links in your message below.
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="host-rules" className="mb-1.5 block text-sm font-medium text-stone-700">
            House rules
          </label>
          <textarea id="host-rules" rows={3} value={form.houseRules}
            onChange={(e) => setForm({ ...form, houseRules: e.target.value })} className={inputClass} />
        </div>
        <div>
          <label htmlFor="host-safety" className="mb-1.5 block text-sm font-medium text-stone-700">
            Safety notes
          </label>
          <textarea id="host-safety" rows={3} value={form.safetyNotes}
            onChange={(e) => setForm({ ...form, safetyNotes: e.target.value })} className={inputClass} />
        </div>
      </div>

      <div>
        <label htmlFor="host-requirements" className="mb-1.5 block text-sm font-medium text-stone-700">
          Traveler requirements
        </label>
        <textarea id="host-requirements" rows={3} value={form.travelerRequirements}
          onChange={(e) => setForm({ ...form, travelerRequirements: e.target.value })} className={inputClass} />
      </div>

      <fieldset>
        <legend className="mb-3 text-sm font-medium text-stone-700">
          Listing tier interest
        </legend>
        <div className="flex flex-wrap gap-4">
          {listingTiers.map((tier) => (
            <label key={tier} className="flex items-center gap-2 text-sm text-stone-600">
              <input type="radio" name="listingTier" value={tier}
                checked={form.listingTier === tier}
                onChange={(e) => setForm({ ...form, listingTier: e.target.value })}
                className="h-4 w-4 border-stone-300 text-ocean-600 focus:ring-ocean-500" />
              {tier}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="host-message" className="mb-1.5 block text-sm font-medium text-stone-700">
          Message/details
        </label>
        <textarea id="host-message" rows={4} value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })} className={inputClass} />
      </div>

      <p className="text-xs text-stone-500">
        Work stay listings are reviewed before publishing. Listing fees, visibility options, and placement details will be provided after submission.
      </p>

      <button type="submit" className="btn-primary">
        Submit Property for Review
      </button>
    </form>
  );
}

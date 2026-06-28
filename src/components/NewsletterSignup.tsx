"use client";

import { useState, FormEvent } from "react";

export default function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    setSubmitted(true);
    setEmail("");
  }

  return (
    <section className="section-padding bg-ocean-700">
      <div className="container-wide mx-auto max-w-2xl text-center">
        <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
          Stay Inspired
        </h2>
        <p className="mt-3 text-ocean-100">
          Destination ideas, travel resources, and work stay updates. No spam.
        </p>

        {submitted ? (
          <p className="mt-8 rounded-xl bg-white/10 px-6 py-4 text-white" role="status">
            Thank you! You&apos;re on the list for travel inspiration.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <div className="flex-1 sm:max-w-sm">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="w-full rounded-full border-0 px-5 py-3 text-sm text-stone-800 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-sunset-400"
                aria-describedby={error ? "newsletter-error" : "newsletter-helper"}
              />
            </div>
            <button type="submit" className="btn-accent whitespace-nowrap">
              Get Travel Inspiration
            </button>
          </form>
        )}
        {error && (
          <p id="newsletter-error" className="mt-2 text-sm text-sunset-100" role="alert">
            {error}
          </p>
        )}
        {!submitted && !error && (
          <p id="newsletter-helper" className="sr-only">
            Destination ideas, travel resources, and work stay updates. No spam.
          </p>
        )}
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  }

  return (
    <section aria-labelledby="newsletter-heading" className="bg-paper">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
        <div className="grid grid-cols-1 lg:grid-cols-5 border border-line">
          <div className="lg:col-span-2 bg-deep-pine text-fog px-8 py-10 flex flex-col justify-center">
            <span className="font-mono text-[11px] uppercase tracking-widest text-fog/60">
              Edition 001 — Statewide
            </span>
            <h2
              id="newsletter-heading"
              className="font-serif text-2xl sm:text-3xl text-white mt-3"
            >
              The First Dispatch
            </h2>
            <p className="text-sm text-fog/80 mt-3 leading-relaxed">
              Maine&apos;s essential statewide report, delivered before the
              day gets moving.
            </p>
          </div>
          <div className="lg:col-span-3 bg-paper px-8 py-10 flex flex-col justify-center">
            {submitted ? (
              <p className="text-pine font-medium">
                You&apos;re on the list. Look for your first dispatch soon.
              </p>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row gap-3"
              >
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="flex-1 border border-line bg-white px-4 py-3 text-sm text-ink placeholder:text-granite outline-none focus:border-signal-red"
                />
                <button
                  type="submit"
                  className="bg-signal-red text-white font-medium text-sm px-6 py-3 hover:bg-signal-red/90 transition-colors"
                >
                  Subscribe
                </button>
              </form>
            )}
            <p className="text-xs text-muted mt-3">
              We respect your inbox. No spam, unsubscribe anytime.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

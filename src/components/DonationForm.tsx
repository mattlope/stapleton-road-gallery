"use client";

import { useState } from "react";

const AMOUNTS = [25, 50, 100, 250] as const;

export default function DonationForm() {
  const [selectedAmount, setSelectedAmount] = useState<number>(50);
  const [customAmount, setCustomAmount] = useState("");
  const [isCustom, setIsCustom] = useState(false);
  const [frequency, setFrequency] = useState<"one-time" | "monthly">("one-time");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const donationAmount = isCustom ? Number(customAmount) || 0 : selectedAmount;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (donationAmount < 1) return;

    setIsSubmitting(true);
    // TODO: Integrate Stripe payment here
    // const response = await fetch('/api/donate', { method: 'POST', body: JSON.stringify({ amount: donationAmount, frequency }) });
    await new Promise((r) => setTimeout(r, 1500)); // Simulate
    setIsSubmitting(false);
    setSuccess(true);
  }

  if (success) {
    return (
      <div className="rounded-lg bg-white p-12 text-center shadow-sm md:p-16">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M20 6L9 17l-5-5" />
          </svg>
        </div>
        <h3 className="font-heading text-2xl font-bold text-black">
          Thank You!
        </h3>
        <p className="mt-3 text-gray">
          Your ${donationAmount} {frequency === "monthly" ? "monthly " : ""}donation
          helps us support underrepresented artists. A confirmation email will be
          sent to you shortly.
        </p>
        <button
          onClick={() => setSuccess(false)}
          className="mt-6 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
        >
          Make another donation
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-lg bg-white p-8 shadow-sm md:p-12"
    >
      {/* Amount selection */}
      <fieldset>
        <legend className="font-heading text-lg font-semibold text-black">
          Select Amount
        </legend>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
          {AMOUNTS.map((amount) => (
            <button
              key={amount}
              type="button"
              onClick={() => {
                setSelectedAmount(amount);
                setIsCustom(false);
              }}
              className={`h-12 rounded-lg border-2 text-base font-semibold transition-colors ${
                !isCustom && selectedAmount === amount
                  ? "border-accent bg-accent text-white"
                  : "border-border text-charcoal hover:border-accent"
              }`}
            >
              ${amount}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setIsCustom(true)}
            className={`h-12 rounded-lg border-2 text-base font-semibold transition-colors ${
              isCustom
                ? "border-accent bg-accent text-white"
                : "border-border text-charcoal hover:border-accent"
            }`}
          >
            Custom
          </button>
        </div>
      </fieldset>

      {/* Custom amount input */}
      {isCustom && (
        <div className="mt-4">
          <label htmlFor="custom-amount" className="sr-only">
            Custom amount
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray">
              $
            </span>
            <input
              id="custom-amount"
              type="number"
              min="1"
              step="1"
              value={customAmount}
              onChange={(e) => setCustomAmount(e.target.value)}
              placeholder="Enter amount"
              className="h-12 w-full rounded-lg border-2 border-border pl-8 pr-4 text-base transition-colors focus:border-accent focus:outline-none focus:ring-3 focus:ring-accent/10"
              autoFocus
            />
          </div>
        </div>
      )}

      {/* Frequency toggle */}
      <fieldset className="mt-6">
        <legend className="font-heading text-lg font-semibold text-black">
          Frequency
        </legend>
        <div className="mt-3 flex gap-3">
          <button
            type="button"
            onClick={() => setFrequency("one-time")}
            className={`h-12 flex-1 rounded-lg border-2 text-base font-semibold transition-colors ${
              frequency === "one-time"
                ? "border-accent bg-accent text-white"
                : "border-border text-charcoal hover:border-accent"
            }`}
          >
            One-time
          </button>
          <button
            type="button"
            onClick={() => setFrequency("monthly")}
            className={`h-12 flex-1 rounded-lg border-2 text-base font-semibold transition-colors ${
              frequency === "monthly"
                ? "border-accent bg-accent text-white"
                : "border-border text-charcoal hover:border-accent"
            }`}
          >
            Monthly
          </button>
        </div>
      </fieldset>

      {/* Stripe payment area placeholder */}
      <div className="mt-6 rounded-lg border-2 border-dashed border-border p-6 text-center">
        <p className="text-sm text-gray">
          Stripe payment form will appear here once API keys are configured.
        </p>
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={isSubmitting || donationAmount < 1}
        className="mt-6 h-14 w-full rounded-lg bg-accent text-base font-semibold text-white transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-accent/30 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 disabled:hover:shadow-none"
      >
        {isSubmitting
          ? "Processing..."
          : `Donate $${donationAmount}${frequency === "monthly" ? "/month" : ""}`}
      </button>

      {/* Tax messaging */}
      <p className="mt-4 text-center text-xs text-gray">
        Stapleton Road Gallery is a 501(c)(3) non-profit organization.
        <br />
        All donations are tax-deductible to the extent allowed by law.
      </p>
    </form>
  );
}

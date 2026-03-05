"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";

interface ContactData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactData>();

  async function onSubmit(data: ContactData) {
    setIsSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to send");
      setSuccess(true);
      reset();
    } catch {
      setError("Something went wrong. Please try again or email us directly.");
    } finally {
      setIsSubmitting(false);
    }
  }

  if (success) {
    return (
      <div className="rounded-lg bg-white p-12 text-center shadow-sm">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M20 6L9 17l-5-5" />
          </svg>
        </div>
        <h3 className="font-heading text-2xl font-bold text-black">
          Message Sent!
        </h3>
        <p className="mt-3 text-gray">
          Thank you for reaching out. We&apos;ll get back to you within 1-2
          business days.
        </p>
        <button
          onClick={() => setSuccess(false)}
          className="mt-6 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-lg bg-white p-8 shadow-sm md:p-12"
    >
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium text-charcoal">
            Name <span className="text-accent">*</span>
          </label>
          <input
            id="contact-name"
            {...register("name", { required: "Name is required" })}
            className="h-12 w-full rounded-lg border-2 border-border px-4 text-base transition-colors focus:border-accent focus:outline-none focus:ring-3 focus:ring-accent/10"
          />
          {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>}
        </div>
        <div>
          <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium text-charcoal">
            Email <span className="text-accent">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            {...register("email", { required: "Email is required" })}
            className="h-12 w-full rounded-lg border-2 border-border px-4 text-base transition-colors focus:border-accent focus:outline-none focus:ring-3 focus:ring-accent/10"
          />
          {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>}
        </div>
      </div>
      <div className="mt-4">
        <label htmlFor="contact-subject" className="mb-1.5 block text-sm font-medium text-charcoal">
          Subject <span className="text-accent">*</span>
        </label>
        <input
          id="contact-subject"
          {...register("subject", { required: "Subject is required" })}
          className="h-12 w-full rounded-lg border-2 border-border px-4 text-base transition-colors focus:border-accent focus:outline-none focus:ring-3 focus:ring-accent/10"
        />
        {errors.subject && <p className="mt-1 text-sm text-red-500">{errors.subject.message}</p>}
      </div>
      <div className="mt-4">
        <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium text-charcoal">
          Message <span className="text-accent">*</span>
        </label>
        <textarea
          id="contact-message"
          rows={6}
          {...register("message", { required: "Message is required" })}
          className="min-h-[150px] w-full rounded-lg border-2 border-border px-4 py-3 text-base transition-colors focus:border-accent focus:outline-none focus:ring-3 focus:ring-accent/10"
        />
        {errors.message && <p className="mt-1 text-sm text-red-500">{errors.message.message}</p>}
      </div>

      {error && (
        <p className="mt-4 text-sm text-red-500">{error}</p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-6 h-14 w-full rounded-lg bg-accent text-base font-semibold text-white transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-accent/30 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isSubmitting ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}

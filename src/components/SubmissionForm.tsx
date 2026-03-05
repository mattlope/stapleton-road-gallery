"use client";

import { useState, useCallback } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod/v4";

const submissionSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  medium: z.string().min(1, "Please select a medium"),
  statement: z
    .string()
    .min(50, "Statement must be at least 50 characters")
    .max(3000, "Statement must be under 3000 characters"),
  website: z.string().url("Must be a valid URL").optional().or(z.literal("")),
  instagram: z.string().optional(),
  heardAbout: z.string().optional(),
  mailingList: z.boolean().optional(),
});

type SubmissionData = z.infer<typeof submissionSchema>;

const MEDIUMS = [
  "Painting",
  "Sculpture",
  "Photography",
  "Mixed Media",
  "Installation",
  "Digital Art",
  "Printmaking",
  "Ceramics",
  "Textile Art",
  "Performance",
  "Video/Film",
  "Other",
];

export default function SubmissionForm() {
  const [files, setFiles] = useState<File[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<SubmissionData>();

  const statementLength = watch("statement")?.length || 0;

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    const droppedFiles = Array.from(e.dataTransfer.files).filter((f) =>
      f.type.startsWith("image/")
    );
    setFiles((prev) => [...prev, ...droppedFiles].slice(0, 5));
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const selected = Array.from(e.target.files).filter((f) =>
      f.type.startsWith("image/")
    );
    setFiles((prev) => [...prev, ...selected].slice(0, 5));
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  async function onSubmit(data: SubmissionData) {
    setIsSubmitting(true);
    try {
      // TODO: Submit to /api/submit with FormData (images + fields)
      await new Promise((r) => setTimeout(r, 1500));
      setSuccess(true);
    } catch {
      alert("Something went wrong. Please try again.");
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
          Submission Received!
        </h3>
        <p className="mt-3 max-w-md mx-auto text-gray">
          Thank you for submitting your work. Our curatorial team will review
          your application and respond within 2-3 weeks. Check your email for
          a confirmation.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-lg bg-white p-8 shadow-sm md:p-12"
    >
      {/* Personal Information */}
      <fieldset>
        <legend className="font-heading text-lg font-semibold text-black">
          Personal Information
        </legend>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div>
            <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-charcoal">
              Full Name <span className="text-accent">*</span>
            </label>
            <input
              id="name"
              {...register("name", { required: "Name is required" })}
              className="h-12 w-full rounded-lg border-2 border-border px-4 text-base transition-colors focus:border-accent focus:outline-none focus:ring-3 focus:ring-accent/10"
            />
            {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>}
          </div>
          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-charcoal">
              Email <span className="text-accent">*</span>
            </label>
            <input
              id="email"
              type="email"
              {...register("email", { required: "Email is required" })}
              className="h-12 w-full rounded-lg border-2 border-border px-4 text-base transition-colors focus:border-accent focus:outline-none focus:ring-3 focus:ring-accent/10"
            />
            {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>}
          </div>
          <div>
            <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-charcoal">
              Phone
            </label>
            <input
              id="phone"
              type="tel"
              {...register("phone")}
              className="h-12 w-full rounded-lg border-2 border-border px-4 text-base transition-colors focus:border-accent focus:outline-none focus:ring-3 focus:ring-accent/10"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="city" className="mb-1.5 block text-sm font-medium text-charcoal">
                City
              </label>
              <input
                id="city"
                {...register("city")}
                className="h-12 w-full rounded-lg border-2 border-border px-4 text-base transition-colors focus:border-accent focus:outline-none focus:ring-3 focus:ring-accent/10"
              />
            </div>
            <div>
              <label htmlFor="state" className="mb-1.5 block text-sm font-medium text-charcoal">
                State
              </label>
              <input
                id="state"
                {...register("state")}
                className="h-12 w-full rounded-lg border-2 border-border px-4 text-base transition-colors focus:border-accent focus:outline-none focus:ring-3 focus:ring-accent/10"
              />
            </div>
          </div>
        </div>
      </fieldset>

      {/* Artistic Practice */}
      <fieldset className="mt-8">
        <legend className="font-heading text-lg font-semibold text-black">
          Artistic Practice
        </legend>
        <div className="mt-4 grid gap-4">
          <div>
            <label htmlFor="medium" className="mb-1.5 block text-sm font-medium text-charcoal">
              Primary Medium <span className="text-accent">*</span>
            </label>
            <select
              id="medium"
              {...register("medium", { required: "Please select a medium" })}
              className="h-12 w-full rounded-lg border-2 border-border px-4 text-base transition-colors focus:border-accent focus:outline-none focus:ring-3 focus:ring-accent/10"
              defaultValue=""
            >
              <option value="" disabled>
                Select your primary medium
              </option>
              {MEDIUMS.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
            {errors.medium && <p className="mt-1 text-sm text-red-500">{errors.medium.message}</p>}
          </div>
          <div>
            <label htmlFor="statement" className="mb-1.5 block text-sm font-medium text-charcoal">
              Artist Statement <span className="text-accent">*</span>
            </label>
            <textarea
              id="statement"
              {...register("statement", {
                required: "Artist statement is required",
                minLength: { value: 50, message: "At least 50 characters" },
                maxLength: { value: 3000, message: "Max 3000 characters" },
              })}
              rows={6}
              className="min-h-[150px] w-full rounded-lg border-2 border-border px-4 py-3 text-base transition-colors focus:border-accent focus:outline-none focus:ring-3 focus:ring-accent/10"
              placeholder="Tell us about your artistic practice, themes, and inspiration..."
            />
            <div className="mt-1 flex justify-between">
              {errors.statement ? (
                <p className="text-sm text-red-500">{errors.statement.message}</p>
              ) : (
                <span />
              )}
              <p className="text-xs text-gray">{statementLength}/3000</p>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label htmlFor="website" className="mb-1.5 block text-sm font-medium text-charcoal">
                Website URL
              </label>
              <input
                id="website"
                type="url"
                {...register("website")}
                placeholder="https://"
                className="h-12 w-full rounded-lg border-2 border-border px-4 text-base transition-colors focus:border-accent focus:outline-none focus:ring-3 focus:ring-accent/10"
              />
            </div>
            <div>
              <label htmlFor="instagram" className="mb-1.5 block text-sm font-medium text-charcoal">
                Instagram Handle
              </label>
              <input
                id="instagram"
                {...register("instagram")}
                placeholder="@username"
                className="h-12 w-full rounded-lg border-2 border-border px-4 text-base transition-colors focus:border-accent focus:outline-none focus:ring-3 focus:ring-accent/10"
              />
            </div>
          </div>
        </div>
      </fieldset>

      {/* Portfolio Upload */}
      <fieldset className="mt-8">
        <legend className="font-heading text-lg font-semibold text-black">
          Portfolio Images (3-5)
        </legend>
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragActive(true);
          }}
          onDragLeave={() => setDragActive(false)}
          onDrop={handleDrop}
          className={`mt-4 flex min-h-[200px] cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed transition-colors ${
            dragActive
              ? "border-accent bg-accent/5"
              : "border-border hover:border-accent"
          }`}
          onClick={() => document.getElementById("file-upload")?.click()}
          role="button"
          tabIndex={0}
          aria-label="Upload portfolio images"
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              document.getElementById("file-upload")?.click();
            }
          }}
        >
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gray" aria-hidden="true">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" strokeLinecap="round" strokeLinejoin="round" />
            <polyline points="17,8 12,3 7,8" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="12" y1="3" x2="12" y2="15" strokeLinecap="round" />
          </svg>
          <p className="mt-3 text-sm text-gray">
            Drag & drop images here or <span className="font-medium text-accent">browse</span>
          </p>
          <p className="mt-1 text-xs text-gray">
            JPG, PNG, or WebP — max 5 images
          </p>
          <input
            id="file-upload"
            type="file"
            accept="image/*"
            multiple
            onChange={handleFileChange}
            className="hidden"
          />
        </div>

        {/* File previews */}
        {files.length > 0 && (
          <div className="mt-4 grid grid-cols-5 gap-3">
            {files.map((file, i) => (
              <div key={i} className="group relative aspect-square overflow-hidden rounded-lg bg-border">
                <img
                  src={URL.createObjectURL(file)}
                  alt={`Upload preview ${i + 1}`}
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    removeFile(i);
                  }}
                  className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-black/60 text-xs text-white opacity-0 transition-opacity group-hover:opacity-100"
                  aria-label={`Remove image ${i + 1}`}
                >
                  &times;
                </button>
              </div>
            ))}
          </div>
        )}
      </fieldset>

      {/* Additional */}
      <fieldset className="mt-8">
        <div>
          <label htmlFor="heardAbout" className="mb-1.5 block text-sm font-medium text-charcoal">
            How did you hear about us?
          </label>
          <input
            id="heardAbout"
            {...register("heardAbout")}
            className="h-12 w-full rounded-lg border-2 border-border px-4 text-base transition-colors focus:border-accent focus:outline-none focus:ring-3 focus:ring-accent/10"
          />
        </div>
        <label className="mt-4 flex items-start gap-3">
          <input
            type="checkbox"
            {...register("mailingList")}
            className="mt-1 h-4 w-4 rounded border-border text-accent focus:ring-accent"
          />
          <span className="text-sm text-charcoal">
            Subscribe to our mailing list for exhibition announcements and
            artist opportunities.
          </span>
        </label>
      </fieldset>

      {/* Submit */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-8 h-14 w-full rounded-lg bg-accent text-base font-semibold text-white transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-accent/30 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isSubmitting ? "Submitting..." : "Submit Application"}
      </button>
    </form>
  );
}

"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import ReduceMotionToggle from "./ReduceMotionToggle";

const NAV_LINKS = [
  { href: "/about", label: "About" },
  { href: "/artists", label: "Artists" },
  { href: "/exhibitions", label: "Exhibitions" },
  { href: "/events", label: "Events" },
  { href: "/support", label: "Support" },
  { href: "/contact", label: "Contact" },
] as const;

const SOCIAL_LINKS = [
  { href: "#", label: "Instagram", icon: "instagram" },
  { href: "#", label: "Facebook", icon: "facebook" },
] as const;

// Slide-from-left overlay animation (300ms ease-out per design.md)
const overlayVariants = {
  closed: { x: "-100%" },
  open: {
    x: 0,
    transition: { duration: 0.3, ease: "easeOut" as const },
  },
  exit: {
    x: "-100%",
    transition: { duration: 0.25, ease: "easeIn" as const },
  },
};

const backdropVariants = {
  closed: { opacity: 0 },
  open: { opacity: 1, transition: { duration: 0.3 } },
  exit: { opacity: 0, transition: { duration: 0.25 } },
};

export default function Navigation() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // Close on Escape key
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape" && mobileOpen) setMobileOpen(false);
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [mobileOpen]);

  // Close menu when route changes
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isActive = useCallback(
    (href: string) => {
      if (href === "/") return pathname === "/";
      return pathname.startsWith(href);
    },
    [pathname]
  );

  return (
    <header className="sticky top-0 z-50">
      {/* ─── Desktop Navigation ─── */}
      <nav
        className="flex h-20 items-center justify-between border-b border-border bg-white px-4 md:px-8 lg:px-16"
        aria-label="Main navigation"
      >
        {/* Mobile: hamburger (left) */}
        <button
          className="flex h-11 w-11 items-center justify-center rounded-lg transition-colors hover:bg-off-white md:hidden"
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>

        {/* Logo */}
        <Link
          href="/"
          className="font-heading text-lg font-bold tracking-tight text-black md:text-xl"
        >
          STAPLETON ROAD
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-6 md:flex lg:gap-8">
          {NAV_LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`text-[0.8125rem] font-medium uppercase tracking-[0.1em] transition-colors lg:text-sm ${
                isActive(href)
                  ? "text-accent"
                  : "text-charcoal hover:text-accent"
              }`}
            >
              {label}
            </Link>
          ))}
          <Link
            href="/support"
            className="ml-2 inline-flex h-11 items-center rounded-lg bg-accent px-6 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-accent/30"
          >
            Donate
          </Link>
        </div>

        {/* Desktop: reduce motion toggle (right side) */}
        <div className="hidden md:block">
          <ReduceMotionToggle />
        </div>

        {/* Mobile: spacer to balance the hamburger (keeps logo centered) */}
        <div className="w-11 md:hidden" aria-hidden="true" />
      </nav>

      {/* ─── Mobile Overlay ─── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              variants={backdropVariants}
              initial="closed"
              animate="open"
              exit="exit"
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm md:hidden"
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />

            {/* Slide panel */}
            <motion.div
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation menu"
              variants={overlayVariants}
              initial="closed"
              animate="open"
              exit="exit"
              className="fixed inset-y-0 left-0 z-50 flex w-full max-w-sm flex-col bg-black/[0.97] px-6 py-6 backdrop-blur-md md:hidden"
            >
              {/* Close button (top right) */}
              <div className="flex items-center justify-between">
                <span className="font-heading text-lg font-bold tracking-tight text-white">
                  STAPLETON ROAD
                </span>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="flex h-11 w-11 items-center justify-center rounded-lg text-white transition-colors hover:bg-white/10"
                  aria-label="Close menu"
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>

              {/* Nav links */}
              <nav className="mt-12 flex flex-col gap-6" aria-label="Mobile navigation">
                {NAV_LINKS.map(({ href, label }) => (
                  <Link
                    key={href}
                    href={href}
                    className={`font-heading text-[2rem] font-semibold leading-tight transition-colors ${
                      isActive(href)
                        ? "text-accent"
                        : "text-white hover:text-accent"
                    }`}
                  >
                    {label}
                  </Link>
                ))}
              </nav>

              {/* Donate button (mobile) */}
              <Link
                href="/support"
                className="mt-8 inline-flex h-14 items-center justify-center rounded-lg bg-accent text-base font-semibold text-white transition-all hover:bg-accent-hover"
              >
                Donate
              </Link>

              {/* Bottom: reduce motion + social icons */}
              <div className="mt-auto flex items-center justify-between pt-8">
                <ReduceMotionToggle variant="dark" />
                <div className="flex gap-4">
                  {SOCIAL_LINKS.map(({ href, label, icon }) => (
                    <a
                      key={icon}
                      href={href}
                      className="text-white/60 transition-colors hover:text-white"
                      aria-label={label}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <SocialIcon name={icon} />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}

/* ─── Inline Social Icons ─── */
function SocialIcon({ name }: { name: string }) {
  if (name === "instagram") {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    );
  }
  if (name === "facebook") {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    );
  }
  return null;
}

"use client";

import { useEffect, useState } from "react";

interface ReduceMotionToggleProps {
  variant?: "light" | "dark";
}

export default function ReduceMotionToggle({
  variant = "light",
}: ReduceMotionToggleProps) {
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    // Check localStorage first
    const stored = localStorage.getItem("reduce-motion");
    if (stored !== null) {
      setReduceMotion(stored === "true");
      if (stored === "true") document.body.classList.add("reduce-motion");
      return;
    }

    // Fall back to system preference
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      setReduceMotion(true);
      document.body.classList.add("reduce-motion");
    }
  }, []);

  function toggle() {
    const next = !reduceMotion;
    setReduceMotion(next);
    localStorage.setItem("reduce-motion", String(next));

    if (next) {
      document.body.classList.add("reduce-motion");
    } else {
      document.body.classList.remove("reduce-motion");
    }
  }

  const colors =
    variant === "dark"
      ? "text-white/60 hover:text-white"
      : "text-gray hover:text-charcoal";

  return (
    <button
      onClick={toggle}
      className={`text-xs font-medium transition-colors ${colors}`}
      aria-label={reduceMotion ? "Enable motion" : "Disable motion"}
    >
      Motion: {reduceMotion ? "OFF" : "ON"}
    </button>
  );
}

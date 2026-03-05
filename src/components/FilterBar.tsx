"use client";

import { MEDIUMS, type Medium } from "@/lib/data";

interface FilterBarProps {
  active: Medium;
  onChange: (medium: Medium) => void;
}

export default function FilterBar({ active, onChange }: FilterBarProps) {
  return (
    <div className="flex flex-wrap gap-2 md:gap-3" role="tablist" aria-label="Filter artists by medium">
      {MEDIUMS.map((medium) => (
        <button
          key={medium}
          role="tab"
          aria-selected={active === medium}
          onClick={() => onChange(medium)}
          className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
            active === medium
              ? "bg-charcoal text-white"
              : "bg-white text-charcoal hover:bg-charcoal/5"
          }`}
        >
          {medium}
        </button>
      ))}
    </div>
  );
}

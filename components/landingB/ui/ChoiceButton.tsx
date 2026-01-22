"use client";

import { ButtonHTMLAttributes } from "react";

interface ChoiceButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  selected?: boolean;
}

export function ChoiceButton({ selected, className = "", children, ...props }: ChoiceButtonProps) {
  const base =
    "w-full text-left rounded-md border px-3 py-3 text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white flex items-center justify-between gap-2";
  const unselected = "bg-white border-gray-200 hover:border-gray-300";
  const selectedClasses =
    "border-red-500 bg-rose-50/70 shadow-[0_0_0_1px_rgba(248,113,113,0.4)]";

  return (
    <button
      type="button"
      className={`${base} ${selected ? selectedClasses : unselected} ${className}`}
      {...props}
    >
      <span className="text-[14px] font-medium text-gray-900">{children}</span>
      {selected && (
        <span
          className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[11px] font-semibold text-white"
          aria-hidden="true"
        >
          ✓
        </span>
      )}
    </button>
  );
}

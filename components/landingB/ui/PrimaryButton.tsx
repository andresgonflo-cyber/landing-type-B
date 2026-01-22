"use client";

import { ButtonHTMLAttributes } from "react";

type PrimaryButtonProps = ButtonHTMLAttributes<HTMLButtonElement>;

export function PrimaryButton({ className = "", disabled, children, ...props }: PrimaryButtonProps) {
  const base =
    "w-full h-13 min-h-[52px] rounded-md text-sm font-semibold tracking-wide flex items-center justify-center transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white";
  const enabledClasses = "bg-red-600 hover:bg-red-700 text-white shadow-sm";
  const disabledClasses = "bg-red-300 text-white cursor-not-allowed";

  return (
    <button
      type="button"
      disabled={disabled}
      className={`${base} ${disabled ? disabledClasses : enabledClasses} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

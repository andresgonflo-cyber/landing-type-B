"use client";

import { InputHTMLAttributes } from "react";

type TextInputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  hint?: string;
};

export function TextInput({ label, id, hint, className = "", ...props }: TextInputProps) {
  const inputId = id ?? props.name ?? "text-input";
  const hintId = hint ? `${inputId}-hint` : undefined;

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={inputId} className="text-xs font-medium text-gray-800">
        {label}
      </label>
      <input
        id={inputId}
        className={`h-11 w-full rounded-md border border-gray-300 bg-white px-3 text-sm text-gray-900 shadow-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white placeholder:text-gray-400 ${className}`}
        aria-describedby={hintId}
        {...props}
      />
      {hint && (
        <p id={hintId} className="text-[11px] text-gray-500">
          {hint}
        </p>
      )}
    </div>
  );
}

"use client";

import { ReactNode } from "react";

interface AlertBoxProps {
  tone?: "yellow" | "red";
  title?: string;
  children: ReactNode;
}

export function AlertBox({ tone = "red", title, children }: AlertBoxProps) {
  const colorClasses =
    tone === "yellow"
      ? "bg-amber-50 border-amber-200 text-amber-900"
      : "bg-rose-50 border-rose-100 text-rose-900";

  const accentClasses = tone === "yellow" ? "bg-amber-400" : "bg-red-500";
  const icon = tone === "yellow" ? "!" : "$";

  return (
    <div
      className={`flex gap-3 rounded-lg border px-3 py-3 text-sm ${colorClasses}`}
      role="status"
    >
      <div className={`w-1 rounded-full ${accentClasses}`} aria-hidden="true" />
      <div className="flex items-start gap-2 flex-1">
        <div
          className={`mt-0.5 flex h-6 w-6 items-center justify-center rounded-full border text-xs font-semibold ${accentClasses} border-white text-white`}
          aria-hidden="true"
        >
          {icon}
        </div>
        <div>
          {title && <div className="text-xs font-semibold tracking-wide uppercase">{title}</div>}
          <div className="mt-0.5 text-[13px] leading-snug">{children}</div>
        </div>
      </div>
    </div>
  );
}

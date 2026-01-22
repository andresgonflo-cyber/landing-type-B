"use client";

import { useEffect, useState } from "react";

interface CountdownTimerProps {
  initialSeconds: number;
}

function formatUnit(value: number) {
  return value.toString().padStart(2, "0");
}

export function CountdownTimer({ initialSeconds }: CountdownTimerProps) {
  const [remaining, setRemaining] = useState(initialSeconds);

  useEffect(() => {
    setRemaining(initialSeconds);
  }, [initialSeconds]);

  useEffect(() => {
    if (remaining <= 0) return;
    const id = window.setInterval(() => {
      setRemaining((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [remaining]);

  const hours = Math.floor(remaining / 3600);
  const minutes = Math.floor((remaining % 3600) / 60);
  const seconds = remaining % 60;

  const blocks = [
    { label: "Hours", value: formatUnit(hours) },
    { label: "Minutes", value: formatUnit(minutes) },
    { label: "Seconds", value: formatUnit(seconds) },
  ];

  return (
    <div className="mt-2 flex gap-2" aria-live="polite" aria-atomic="true">
      {blocks.map((block) => (
        <div key={block.label} className="flex flex-col items-center text-xs text-red-900">
          <div className="flex h-10 w-12 items-center justify-center rounded-md bg-red-600 text-sm font-semibold text-white">
            {block.value}
          </div>
          <span className="mt-1 text-[11px] font-medium tracking-wide uppercase">
            {block.label}
          </span>
        </div>
      ))}
    </div>
  );
}

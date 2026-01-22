"use client";

interface ProgressBarProps {
  value: number; // 0-100
}

export function ProgressBar({ value }: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div className="w-full h-1.5 bg-gray-100">
      <div
        className="h-full bg-red-600 transition-all duration-300 ease-out"
        style={{ width: `${clamped}%` }}
        aria-hidden="true"
      />
    </div>
  );
}

"use client";

import { ReactNode } from "react";

interface CardShellProps {
  children: ReactNode;
}

export function CardShell({ children }: CardShellProps) {
  return (
    <div className="min-h-screen bg-[#f2f2f2] flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-sm">
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
          {children}
        </div>
      </div>
    </div>
  );
}

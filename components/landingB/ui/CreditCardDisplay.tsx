"use client";

import Image from "next/image";

interface CreditCardDisplayProps {
  type: "medicare" | "recovery";
}

export function CreditCardDisplay({ type }: CreditCardDisplayProps) {
  const imagePath = type === "medicare" ? "/images/tarjetas del flow 1.png" : "/images/tarjetas del flow 2.png";
  const altText = type === "medicare" ? "Medicare Wellness Card" : "Recovery Act Credit Card";

  return (
    <div className="relative h-32 w-48">
      <Image
        src={imagePath}
        alt={altText}
        fill
        className="object-contain drop-shadow-lg"
        priority
      />
    </div>
  );
}

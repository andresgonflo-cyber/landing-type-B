"use client";

interface CreditCardDisplayProps {
  type: "medicare" | "recovery";
}

export function CreditCardDisplay({ type }: CreditCardDisplayProps) {
  if (type === "medicare") {
    return (
      <div className="relative h-28 w-48">
        {/* Back card */}
        <div className="absolute -right-3 top-3 h-full w-full rounded-xl bg-slate-800 shadow-lg" />

        {/* Front card */}
        <div className="absolute inset-0 rounded-xl bg-teal-700 shadow-2xl p-4 flex flex-col justify-between text-white text-xs">
          {/* Chip */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-6 bg-amber-300 rounded-sm" />
          </div>

          {/* Card number */}
          <div className="space-y-2">
            <p className="text-lg font-mono font-semibold tracking-widest">
              1234 5678 9012 3456
            </p>
            <div className="flex justify-between text-[10px]">
              <span>Walgreens Walmart Kroger</span>
            </div>
          </div>

          {/* Title */}
          <div className="text-[10px] font-semibold">
            <p>Medicare</p>
            <p>WELLNESS CARD</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-28 w-48">
      {/* Back card */}
      <div className="absolute -right-3 top-3 h-full w-full rounded-xl bg-slate-900 shadow-lg" />

      {/* Front card */}
      <div className="absolute inset-0 rounded-xl bg-blue-900 shadow-2xl p-4 flex flex-col justify-between text-white text-xs">
        {/* Chip */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-6 bg-gray-400 rounded-sm" />
        </div>

        {/* Top amount */}
        <div className="text-right">
          <p className="text-lg font-semibold">$1,407.32</p>
        </div>

        {/* Card title and details */}
        <div className="space-y-1">
          <p className="font-semibold tracking-wide">RECOVERY ACT</p>
          <p className="text-[10px]">RECOVERY CREDIT</p>
          <p className="text-[10px]">ACCEPTED AT</p>
          <p className="text-[10px] font-semibold">
            Walmart Target Kroger DOLLAR GENERAL VISA
          </p>
        </div>

        {/* Contactless */}
        <div className="text-right text-xs">
          <span>≈</span>
        </div>
      </div>
    </div>
  );
}

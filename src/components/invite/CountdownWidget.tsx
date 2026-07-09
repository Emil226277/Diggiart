"use client";

import { useEffect, useState } from "react";
import type { CountdownVariant } from "@/lib/builder-schema";

function getTimeLeft(targetDate: string | Date) {
  const diff = new Date(targetDate).getTime() - Date.now();
  const clamped = Math.max(diff, 0);

  return {
    days: Math.floor(clamped / (1000 * 60 * 60 * 24)),
    hours: Math.floor((clamped / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((clamped / (1000 * 60)) % 60),
    seconds: Math.floor((clamped / 1000) % 60),
  };
}

export function CountdownWidget({
  weddingDate,
  variant = "cards",
}: {
  weddingDate: string | Date;
  variant?: CountdownVariant;
}) {
  // Server və client'in ilk render'i eyni (null) olmalıdır ki hydration
  // uyğunsuzluğu yaranmasın — Date.now() yalnız client mount olduqdan
  // sonra, useEffect içində hesablanır.
  const [timeLeft, setTimeLeft] = useState<ReturnType<typeof getTimeLeft> | null>(null);

  useEffect(() => {
    setTimeLeft(getTimeLeft(weddingDate));
    const interval = setInterval(() => setTimeLeft(getTimeLeft(weddingDate)), 1000);
    return () => clearInterval(interval);
  }, [weddingDate]);

  const units: Array<[string, number]> = [
    ["Gün", timeLeft?.days ?? 0],
    ["Saat", timeLeft?.hours ?? 0],
    ["Dəqiqə", timeLeft?.minutes ?? 0],
    ["Saniyə", timeLeft?.seconds ?? 0],
  ];
  const display = (value: number) => (timeLeft ? String(value).padStart(2, "0") : "—");

  return (
    <section className="bg-cream px-6 py-16 text-center text-ink">
      <h2 className="mb-8 font-serif text-2xl">Böyük Günə Qalan Vaxt</h2>

      {variant === "minimal" && (
        <p className="font-serif text-2xl text-ink/80 sm:text-3xl">
          {units.map(([label, value], i) => (
            <span key={label}>
              {i > 0 && <span className="mx-2 text-ink/30">·</span>}
              {display(value)} <span className="text-base text-ink/50">{label}</span>
            </span>
          ))}
        </p>
      )}

      {variant === "circles" && (
        <div className="mx-auto flex max-w-md justify-center gap-3 sm:gap-6">
          {units.map(([label, value]) => (
            <div key={label} className="flex flex-col items-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-brand-300 font-serif text-xl text-brand-700 sm:h-20 sm:w-20 sm:text-2xl">
                {display(value)}
              </span>
              <span className="mt-2 text-xs uppercase tracking-wide text-ink/50">{label}</span>
            </div>
          ))}
        </div>
      )}

      {variant === "cards" && (
        <div className="mx-auto flex max-w-md justify-center gap-2 sm:gap-4">
          {units.map(([label, value]) => (
            <div
              key={label}
              className="flex flex-1 flex-col items-center rounded-2xl border border-ink/10 bg-white py-4 shadow-sm"
            >
              <span className="font-serif text-3xl text-brand-700 sm:text-4xl">{display(value)}</span>
              <span className="mt-1 text-xs uppercase tracking-wide text-ink/50">{label}</span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

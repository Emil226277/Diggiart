"use client";

import { useEffect, useState } from "react";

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

export function CountdownWidget({ weddingDate }: { weddingDate: string | Date }) {
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(weddingDate));

  useEffect(() => {
    const interval = setInterval(() => setTimeLeft(getTimeLeft(weddingDate)), 1000);
    return () => clearInterval(interval);
  }, [weddingDate]);

  const units: Array<[string, number]> = [
    ["Gün", timeLeft.days],
    ["Saat", timeLeft.hours],
    ["Dakika", timeLeft.minutes],
    ["Saniye", timeLeft.seconds],
  ];

  return (
    <section className="bg-cream px-6 py-16 text-center text-ink">
      <h2 className="mb-8 font-serif text-2xl">Büyük Güne Kalan Süre</h2>
      <div className="mx-auto flex max-w-md justify-center gap-4 sm:gap-8">
        {units.map(([label, value]) => (
          <div key={label} className="flex flex-col items-center">
            <span className="font-serif text-3xl sm:text-4xl">{String(value).padStart(2, "0")}</span>
            <span className="mt-1 text-xs uppercase tracking-wide text-ink/50">{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

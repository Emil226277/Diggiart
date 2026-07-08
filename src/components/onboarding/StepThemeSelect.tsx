"use client";

import Image from "next/image";
import { useOnboardingStore, type OnboardingTheme } from "@/lib/onboarding-store";

export function StepThemeSelect({ themes }: { themes: OnboardingTheme[] }) {
  const selectedTheme = useOnboardingStore((s) => s.theme);
  const setTheme = useOnboardingStore((s) => s.setTheme);
  const setStep = useOnboardingStore((s) => s.setStep);

  return (
    <div>
      <h2 className="mb-6 text-center font-serif text-2xl text-ink">Temanı Seç</h2>

      {themes.length === 0 ? (
        <p className="text-center text-ink/60">Henüz yayınlanmış tema bulunmuyor.</p>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
          {themes.map((theme) => {
            const isSelected = theme.id === selectedTheme?.id;
            return (
              <button
                key={theme.id}
                type="button"
                onClick={() => setTheme(theme)}
                className={`overflow-hidden rounded-xl border-2 text-left transition ${
                  isSelected ? "border-brand-500" : "border-transparent hover:border-brand-200"
                }`}
              >
                <div className="relative aspect-[3/4] w-full bg-brand-50">
                  {theme.thumbnailUrl ? (
                    <Image src={theme.thumbnailUrl} alt={theme.name} fill className="object-cover" />
                  ) : (
                    <div className="flex h-full items-center justify-center px-2 text-center font-serif text-brand-300">
                      {theme.name}
                    </div>
                  )}
                </div>
                <p className="p-2 text-sm font-medium text-ink">{theme.name}</p>
              </button>
            );
          })}
        </div>
      )}

      <div className="mt-8 flex justify-end">
        <button
          type="button"
          disabled={!selectedTheme}
          onClick={() => setStep(2)}
          className="rounded-full bg-brand-500 px-8 py-3 font-medium text-white transition hover:bg-brand-600 disabled:opacity-50"
        >
          Devam Et
        </button>
      </div>
    </div>
  );
}

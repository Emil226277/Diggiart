"use client";

import { useEffect } from "react";
import { useOnboardingStore, type OnboardingTheme } from "@/lib/onboarding-store";
import { StepThemeSelect } from "./StepThemeSelect";
import { StepDetails } from "./StepDetails";
import { StepPreview } from "./StepPreview";
import { StepPayment } from "./StepPayment";

const STEP_LABELS = ["Tema", "Məlumatlar", "Önbaxış", "Ödəniş"];

export function OnboardingWizard({
  themes,
  presetThemeSlug,
  formattedPrice,
}: {
  themes: OnboardingTheme[];
  presetThemeSlug?: string;
  formattedPrice: string;
}) {
  const step = useOnboardingStore((s) => s.step);
  const theme = useOnboardingStore((s) => s.theme);
  const setTheme = useOnboardingStore((s) => s.setTheme);

  useEffect(() => {
    if (!presetThemeSlug || theme) return;
    const preset = themes.find((t) => t.slug === presetThemeSlug);
    if (preset) setTheme(preset);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [presetThemeSlug]);

  return (
    <div>
      <ol className="mb-10 flex items-center justify-center gap-2 text-sm">
        {STEP_LABELS.map((label, index) => {
          const num = index + 1;
          const active = step === num;
          const done = step > num;
          return (
            <li key={label} className="flex items-center gap-2">
              <span
                className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-medium ${
                  active
                    ? "bg-brand-500 text-white"
                    : done
                      ? "bg-brand-100 text-brand-600"
                      : "bg-ink/5 text-ink/40"
                }`}
              >
                {num}
              </span>
              <span className={active ? "text-ink" : "text-ink/40"}>{label}</span>
              {num < STEP_LABELS.length && <span className="mx-2 text-ink/20">—</span>}
            </li>
          );
        })}
      </ol>

      {step === 1 && <StepThemeSelect themes={themes} />}
      {step === 2 && <StepDetails />}
      {step === 3 && <StepPreview />}
      {step === 4 && <StepPayment formattedPrice={formattedPrice} />}
    </div>
  );
}

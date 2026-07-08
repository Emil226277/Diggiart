import Image from "next/image";
import type { OnboardingTheme } from "./types";

export function StepThemeSelect({
  themes,
  selectedThemeId,
  onSelect,
}: {
  themes: OnboardingTheme[];
  selectedThemeId: string | null;
  onSelect: (theme: OnboardingTheme) => void;
}) {
  return (
    <div>
      <h2 className="mb-6 font-serif text-2xl text-ink">1. Temanı Seç</h2>
      {themes.length === 0 ? (
        <p className="text-ink/60">Henüz yayınlanmış tema bulunmuyor.</p>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {themes.map((theme) => {
            const isSelected = theme.id === selectedThemeId;
            return (
              <button
                key={theme.id}
                type="button"
                onClick={() => onSelect(theme)}
                className={`overflow-hidden rounded-xl border-2 text-left transition ${
                  isSelected ? "border-brand-500" : "border-transparent hover:border-brand-200"
                }`}
              >
                <div className="relative aspect-[3/4] w-full bg-brand-50">
                  {theme.thumbnailUrl ? (
                    <Image src={theme.thumbnailUrl} alt={theme.name} fill className="object-cover" />
                  ) : (
                    <div className="flex h-full items-center justify-center font-serif text-brand-300">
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
    </div>
  );
}

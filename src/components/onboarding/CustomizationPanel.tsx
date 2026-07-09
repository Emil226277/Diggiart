"use client";

import { useOnboardingStore } from "@/lib/onboarding-store";
import { getCustomizableElements } from "@/lib/customization";
import { AVAILABLE_FONTS } from "@/lib/fonts";
import type { BuilderThemeSchema } from "@/lib/builder-schema";

export function CustomizationPanel({ schema }: { schema: BuilderThemeSchema | null | undefined }) {
  const customStyles = useOnboardingStore((s) => s.customStyles);
  const setCustomStyle = useOnboardingStore((s) => s.setCustomStyle);

  const customizable = getCustomizableElements(schema);

  if (customizable.length === 0) {
    return null;
  }

  return (
    <div>
      <h3 className="mb-3 font-medium text-ink">Rəng və Şrift Fərdiləşdirmə</h3>
      <div className="space-y-3">
        {customizable.map((item) => {
          const current = customStyles[item.elementId] ?? {};
          return (
            <div
              key={item.elementId}
              className="flex flex-wrap items-center gap-4 rounded-lg border border-ink/10 p-3"
            >
              <span className="min-w-[140px] flex-1 text-sm text-ink/70">{item.label}</span>
              {item.canEditColor && (
                <label className="flex items-center gap-2 text-xs text-ink/50">
                  Rəng
                  <input
                    type="color"
                    value={current.color ?? item.defaultColor ?? "#2b2320"}
                    onChange={(e) => setCustomStyle(item.elementId, { color: e.target.value })}
                    className="h-8 w-8 rounded border border-ink/15"
                  />
                </label>
              )}
              {item.canEditFont && (
                <label className="flex items-center gap-2 text-xs text-ink/50">
                  Şrift
                  <select
                    value={current.fontFamily ?? item.defaultFont ?? AVAILABLE_FONTS[0]}
                    onChange={(e) => setCustomStyle(item.elementId, { fontFamily: e.target.value })}
                    className="rounded-md border border-ink/15 px-2 py-1.5 text-sm"
                  >
                    {AVAILABLE_FONTS.map((font) => (
                      <option key={font} value={font}>
                        {font}
                      </option>
                    ))}
                  </select>
                </label>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

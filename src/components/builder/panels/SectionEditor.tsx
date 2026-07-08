"use client";

import { useBuilderStore } from "@/lib/builder-store";
import type { Section } from "@/lib/builder-schema";
import { UploadField } from "./UploadField";

const inputClass =
  "w-full rounded-md border border-ink/15 px-2.5 py-1.5 text-sm outline-none focus:border-brand-500";

const BACKGROUND_TYPE_LABELS: Record<"color" | "image" | "video", string> = {
  color: "Renk",
  image: "Görsel",
  video: "Video",
};

export function SectionEditor({ section }: { section: Section }) {
  const updateSection = useBuilderStore((s) => s.updateSection);

  return (
    <div className="space-y-6">
      <div>
        <h3 className="mb-3 text-sm font-semibold text-ink">Bölüm Ayarları</h3>
        <label className="mb-1 block text-xs text-ink/50">Yükseklik (CSS: 100vh, 600px, auto...)</label>
        <input
          value={section.height}
          onChange={(e) => updateSection(section.id, { height: e.target.value })}
          className={inputClass}
        />
      </div>

      <div>
        <h4 className="mb-2 text-xs font-medium uppercase tracking-wide text-ink/40">Arka Plan</h4>
        <div className="mb-3 flex gap-1.5">
          {(Object.keys(BACKGROUND_TYPE_LABELS) as Array<"color" | "image" | "video">).map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => updateSection(section.id, { background: { ...section.background, type } })}
              className={`flex-1 rounded-md border px-2 py-1.5 text-xs ${
                section.background.type === type
                  ? "border-brand-500 bg-brand-50 text-brand-600"
                  : "border-ink/15 text-ink/60 hover:bg-ink/5"
              }`}
            >
              {BACKGROUND_TYPE_LABELS[type]}
            </button>
          ))}
        </div>

        {section.background.type === "color" ? (
          <input
            type="color"
            value={section.background.value || "#ffffff"}
            onChange={(e) =>
              updateSection(section.id, { background: { ...section.background, value: e.target.value } })
            }
            className="h-9 w-full rounded-md border border-ink/15"
          />
        ) : (
          <UploadField
            kind={section.background.type === "video" ? "video" : "image"}
            value={section.background.value}
            onChange={(url) => updateSection(section.id, { background: { ...section.background, value: url } })}
          />
        )}
      </div>
    </div>
  );
}

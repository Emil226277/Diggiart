import { ThemeRenderer } from "@/components/theme-renderer";
import type { ThemeSchema } from "@/types/theme";
import type { DraftInvitation } from "./types";

export function StepPreview({
  draft,
  schema,
}: {
  draft: DraftInvitation;
  schema: ThemeSchema | null;
}) {
  if (!schema) {
    return <p className="text-ink/60">Bu tema için önizleme şeması bulunamadı.</p>;
  }

  return (
    <div>
      <h2 className="mb-6 font-serif text-2xl text-ink">3. Önizleme</h2>
      <div className="overflow-hidden rounded-2xl border border-ink/10">
        <ThemeRenderer
          schema={schema}
          invitation={{
            brideName: draft.brideName || "Gelin",
            groomName: draft.groomName || "Damat",
            weddingDate: draft.weddingDate || new Date().toISOString(),
            venueName: draft.venueName,
            venueAddress: draft.venueAddress,
            storyText: draft.storyText,
            language: draft.language,
            customStyles: { primaryColor: draft.primaryColor, font: draft.font },
            timelineItems: draft.timelineItems.map((item, i) => ({ id: String(i), ...item })),
            menuItems: draft.menuItems.map((item, i) => ({ id: String(i), ...item })),
            photos: draft.photos.map((p) => ({ id: p.id, url: p.url })),
            slug: draft.slug,
          }}
        />
      </div>
    </div>
  );
}

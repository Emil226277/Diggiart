"use client";

import { useEffect, useState } from "react";
import { Music } from "lucide-react";
import type { BuilderThemeSchema, CountdownVariant, TimelineVariant } from "@/lib/builder-schema";
import { mapInvitationToBoundData } from "@/lib/invitation-data";
import { ScaledCanvas } from "@/components/ScaledCanvas";
import { CountdownWidget } from "@/components/invite/CountdownWidget";
import { TimelineWidget } from "@/components/invite/TimelineWidget";
import { MenuWidget } from "@/components/invite/MenuWidget";
import { MapEmbed } from "@/components/invite/MapEmbed";
import { GiftCard } from "@/components/invite/GiftCard";
import { PhotoGalleryWidget } from "@/components/invite/PhotoGalleryWidget";

export interface EditLivePreviewValues {
  brideName: string;
  groomName: string;
  weddingDate: string;
  venueName: string;
  venueAddress: string;
  storyText: string;
  language: "az" | "en";
  musicUrl: string;
  giftEnabled: boolean;
  giftIban: string;
  giftAccountHolder: string;
  customStyles: Record<string, { color?: string; fontFamily?: string }>;
  timelineItems: Array<{ time: string; title: string; description: string }>;
  menuItems: Array<{ category: string; name: string }>;
  photos: Array<{ id: string; url: string }>;
  timelineEnabled: boolean;
  menuEnabled: boolean;
  mapEnabled: boolean;
  galleryLayout: "grid" | "slider" | "polaroid";
}

export function EditLivePreview({
  values,
  themeSchema,
}: {
  values: EditLivePreviewValues;
  themeSchema: BuilderThemeSchema;
}) {
  // weddingDate formatlaması (Intl.DateTimeFormat) server/client saat qurşağı
  // fərqinə görə fərqli mətn verə bilər — hydration uyğunsuzluğunun qarşısını
  // almaq üçün bu önbaxış yalnız client mount olduqdan sonra render edilir.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return <div className="flex h-[82vh] items-center justify-center text-sm text-ink/40">Önbaxış yüklənir...</div>;
  }

  const boundData = mapInvitationToBoundData({
    brideName: values.brideName || "Gəlin",
    groomName: values.groomName || "Bəy",
    weddingDate: values.weddingDate ? new Date(values.weddingDate) : new Date(),
    venueName: values.venueName,
    venueAddress: values.venueAddress,
    storyText: values.storyText,
    language: values.language,
    photos: values.photos,
  });

  const countdownVariant = (themeSchema.sections.find((s) => s.type === "countdown" && !s.hidden)
    ?.variant ?? "cards") as CountdownVariant;
  const timelineVariant = (themeSchema.sections.find((s) => s.type === "timeline" && !s.hidden)
    ?.variant ?? "line") as TimelineVariant;

  const visibleTimeline = values.timelineItems.filter((i) => i.time && i.title);
  const visibleMenu = values.menuItems.filter((i) => i.category && i.name);

  return (
    <div className="max-h-[82vh] overflow-y-auto">
      <ScaledCanvas
        schema={themeSchema}
        data={boundData}
        customStyles={values.customStyles}
        editable={false}
      />

      {values.weddingDate && (
        <CountdownWidget weddingDate={values.weddingDate} variant={countdownVariant} />
      )}

      {values.timelineEnabled && visibleTimeline.length > 0 && (
        <TimelineWidget
          items={visibleTimeline.map((t, i) => ({ id: String(i), ...t }))}
          variant={timelineVariant}
        />
      )}

      {values.menuEnabled && visibleMenu.length > 0 && (
        <MenuWidget items={visibleMenu.map((m, i) => ({ id: String(i), ...m }))} />
      )}

      {values.mapEnabled && values.venueAddress && (
        <MapEmbed venueName={values.venueName} venueAddress={values.venueAddress} />
      )}

      <PhotoGalleryWidget photos={values.photos} layout={values.galleryLayout} />

      {values.giftEnabled && values.giftIban && (
        <GiftCard iban={values.giftIban} accountHolder={values.giftAccountHolder} />
      )}

      {values.musicUrl && (
        <div className="flex items-center justify-center gap-2 bg-cream px-6 py-6 text-sm text-ink/50">
          <Music size={14} /> Musiqi dərc olunmuş səhifədə çalınacaq
        </div>
      )}
    </div>
  );
}

"use client";

import { Monitor, Smartphone } from "lucide-react";
import { useOnboardingStore } from "@/lib/onboarding-store";
import { ScaledCanvas } from "@/components/ScaledCanvas";
import type { BuilderThemeSchema } from "@/lib/builder-schema";
import { mapInvitationToBoundData } from "@/lib/invitation-data";

export function StepPreview() {
  const theme = useOnboardingStore((s) => s.theme);
  const setStep = useOnboardingStore((s) => s.setStep);
  const device = useOnboardingStore((s) => s.device);
  const setDevice = useOnboardingStore((s) => s.setDevice);

  const brideName = useOnboardingStore((s) => s.brideName);
  const groomName = useOnboardingStore((s) => s.groomName);
  const weddingDate = useOnboardingStore((s) => s.weddingDate);
  const venueName = useOnboardingStore((s) => s.venueName);
  const venueAddress = useOnboardingStore((s) => s.venueAddress);
  const storyText = useOnboardingStore((s) => s.storyText);
  const language = useOnboardingStore((s) => s.language);
  const photos = useOnboardingStore((s) => s.photos);
  const customStyles = useOnboardingStore((s) => s.customStyles);

  const schema = theme?.publishedSchema as BuilderThemeSchema | null | undefined;

  const boundData = mapInvitationToBoundData({
    brideName: brideName || "Gəlin",
    groomName: groomName || "Bəy",
    weddingDate: weddingDate ? new Date(weddingDate) : new Date(),
    venueName,
    venueAddress,
    storyText,
    language,
    photos: photos.map((p) => ({ url: p.url })),
  });

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="font-serif text-2xl text-ink">Önbaxış</h2>
        <div className="flex items-center gap-1 rounded-full bg-ink/5 p-1">
          <button
            type="button"
            onClick={() => setDevice("desktop")}
            className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium ${
              device === "desktop" ? "bg-white shadow-sm" : "text-ink/50"
            }`}
          >
            <Monitor size={14} /> Masaüstü
          </button>
          <button
            type="button"
            onClick={() => setDevice("mobile")}
            className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium ${
              device === "mobile" ? "bg-white shadow-sm" : "text-ink/50"
            }`}
          >
            <Smartphone size={14} /> Mobil
          </button>
        </div>
      </div>

      <div className="overflow-auto rounded-2xl border border-ink/10 bg-ink/5 p-6">
        {schema ? (
          <div
            className="mx-auto overflow-hidden rounded-lg shadow-xl transition-[width] duration-300"
            style={{ width: device === "mobile" ? 390 : "100%", maxWidth: "100%" }}
          >
            <ScaledCanvas schema={schema} data={boundData} customStyles={customStyles} editable={false} />
          </div>
        ) : (
          <p className="py-20 text-center text-ink/50">Bu tema üçün önbaxış sxemi tapılmadı.</p>
        )}
      </div>

      <div className="mt-8 flex justify-between">
        <button type="button" onClick={() => setStep(2)} className="text-ink/50 hover:text-ink">
          Redaktə Et
        </button>
        <button
          type="button"
          onClick={() => setStep(4)}
          className="rounded-full bg-brand-500 px-8 py-3 font-medium text-white transition hover:bg-brand-600"
        >
          Davam Et
        </button>
      </div>
    </div>
  );
}

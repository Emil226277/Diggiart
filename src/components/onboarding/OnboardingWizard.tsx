"use client";

import { useEffect, useState } from "react";
import { StepThemeSelect } from "./StepThemeSelect";
import { StepDetails } from "./StepDetails";
import { StepPreview } from "./StepPreview";
import { StepPayment } from "./StepPayment";
import { getThemeSchema, type DraftInvitation, type OnboardingTheme } from "./types";

const STEP_LABELS = ["Tema Seç", "Bilgiler", "Önizle", "Öde"];

function emptyDraft(id: string, slug: string, themeId: string): DraftInvitation {
  return {
    id,
    slug,
    themeId,
    brideName: "",
    groomName: "",
    weddingDate: "",
    venueName: "",
    venueAddress: "",
    storyText: "",
    language: "tr",
    primaryColor: "",
    font: "",
    timelineItems: [],
    menuItems: [],
    photos: [],
  };
}

export function OnboardingWizard({
  themes,
  presetThemeSlug,
  resumeInvitationId,
  formattedPrice,
}: {
  themes: OnboardingTheme[];
  presetThemeSlug?: string;
  resumeInvitationId?: string;
  formattedPrice: string;
}) {
  const [step, setStep] = useState(1);
  const [selectedTheme, setSelectedTheme] = useState<OnboardingTheme | null>(
    themes.find((t) => t.slug === presetThemeSlug) ?? null,
  );
  const [draft, setDraft] = useState<DraftInvitation | null>(null);
  const [creating, setCreating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!resumeInvitationId) return;

    fetch(`/api/invitations/${resumeInvitationId}`)
      .then((res) => res.json())
      .then((data) => {
        const theme = themes.find((t) => t.id === data.themeId);
        if (theme) setSelectedTheme(theme);
        setDraft({
          id: data.id,
          slug: data.slug,
          themeId: data.themeId,
          brideName: data.brideName ?? "",
          groomName: data.groomName ?? "",
          weddingDate: data.weddingDate ? data.weddingDate.slice(0, 16) : "",
          venueName: data.venueName ?? "",
          venueAddress: data.venueAddress ?? "",
          storyText: data.storyText ?? "",
          language: data.language ?? "tr",
          primaryColor: data.customStyles?.primaryColor ?? "",
          font: data.customStyles?.font ?? "",
          timelineItems: data.timelineItems ?? [],
          menuItems: data.menuItems ?? [],
          photos: data.photos ?? [],
        });
        setStep(4);
      })
      .catch(() => setError("Davetiye yüklenemedi"));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resumeInvitationId]);

  async function handleThemeConfirm() {
    if (!selectedTheme) return;
    setCreating(true);
    setError(null);

    try {
      const res = await fetch("/api/invitations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ themeId: selectedTheme.id }),
      });

      if (!res.ok) throw new Error("Davetiye oluşturulamadı");

      const data = await res.json();
      setDraft(emptyDraft(data.id, data.slug, data.themeId));
      setStep(2);
    } catch {
      setError("Davetiye oluşturulurken bir hata oluştu");
    } finally {
      setCreating(false);
    }
  }

  async function handleDetailsConfirm() {
    if (!draft) return;
    setSaving(true);
    setError(null);

    try {
      const res = await fetch(`/api/invitations/${draft.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          brideName: draft.brideName,
          groomName: draft.groomName,
          weddingDate: draft.weddingDate ? new Date(draft.weddingDate).toISOString() : undefined,
          venueName: draft.venueName,
          venueAddress: draft.venueAddress,
          storyText: draft.storyText,
          language: draft.language,
          customStyles: { primaryColor: draft.primaryColor, font: draft.font },
          timelineItems: draft.timelineItems.filter((i) => i.time && i.title),
          menuItems: draft.menuItems.filter((i) => i.category && i.name),
        }),
      });

      if (!res.ok) throw new Error("Kaydedilemedi");
      setStep(3);
    } catch {
      setError("Bilgiler kaydedilirken bir hata oluştu");
    } finally {
      setSaving(false);
    }
  }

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

      {error && (
        <p className="mb-6 rounded-lg bg-brand-50 px-4 py-3 text-sm text-brand-600">{error}</p>
      )}

      {step === 1 && (
        <div>
          <StepThemeSelect
            themes={themes}
            selectedThemeId={selectedTheme?.id ?? null}
            onSelect={setSelectedTheme}
          />
          <div className="mt-8 flex justify-end">
            <button
              type="button"
              disabled={!selectedTheme || creating}
              onClick={handleThemeConfirm}
              className="rounded-full bg-brand-500 px-8 py-3 font-medium text-white transition hover:bg-brand-600 disabled:opacity-50"
            >
              {creating ? "Oluşturuluyor..." : "Devam Et"}
            </button>
          </div>
        </div>
      )}

      {step === 2 && draft && selectedTheme && (
        <div>
          <StepDetails
            draft={draft}
            onChange={(patch) => setDraft({ ...draft, ...patch })}
            customization={getThemeSchema(selectedTheme)?.allowedCustomization}
          />
          <div className="mt-8 flex justify-between">
            <button type="button" onClick={() => setStep(1)} className="text-ink/50 hover:text-ink">
              Geri
            </button>
            <button
              type="button"
              disabled={saving || !draft.brideName || !draft.groomName || !draft.weddingDate}
              onClick={handleDetailsConfirm}
              className="rounded-full bg-brand-500 px-8 py-3 font-medium text-white transition hover:bg-brand-600 disabled:opacity-50"
            >
              {saving ? "Kaydediliyor..." : "Devam Et"}
            </button>
          </div>
        </div>
      )}

      {step === 3 && draft && selectedTheme && (
        <div>
          <StepPreview draft={draft} schema={getThemeSchema(selectedTheme)} />
          <div className="mt-8 flex justify-between">
            <button type="button" onClick={() => setStep(2)} className="text-ink/50 hover:text-ink">
              Geri
            </button>
            <button
              type="button"
              onClick={() => setStep(4)}
              className="rounded-full bg-brand-500 px-8 py-3 font-medium text-white transition hover:bg-brand-600"
            >
              Devam Et
            </button>
          </div>
        </div>
      )}

      {step === 4 && draft && (
        <div>
          <StepPayment draft={draft} formattedPrice={formattedPrice} />
          <div className="mt-8">
            <button type="button" onClick={() => setStep(3)} className="text-ink/50 hover:text-ink">
              Geri
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

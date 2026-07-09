"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { X } from "lucide-react";
import type { BuilderThemeSchema } from "@/lib/builder-schema";
import { getCustomizableElements } from "@/lib/customization";
import { AVAILABLE_FONTS } from "@/lib/fonts";
import { uploadFileToR2 } from "@/lib/upload-client";

interface TimelineItemValue {
  time: string;
  title: string;
  description: string;
}

interface MenuItemValue {
  category: string;
  name: string;
}

interface PhotoValue {
  id: string;
  url: string;
}

interface InvitationValues {
  id: string;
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
  timelineItems: TimelineItemValue[];
  menuItems: MenuItemValue[];
  photos: PhotoValue[];
}

const inputClass =
  "w-full rounded-lg border border-ink/15 px-4 py-2.5 outline-none focus:border-brand-500";

export function EditInvitationForm({
  invitation,
  themeSchema,
}: {
  invitation: InvitationValues;
  themeSchema: BuilderThemeSchema;
}) {
  const router = useRouter();
  const [values, setValues] = useState(invitation);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [uploadingMusic, setUploadingMusic] = useState(false);

  function patch(partial: Partial<InvitationValues>) {
    setValues((v) => ({ ...v, ...partial }));
  }

  async function handlePhotoUpload(files: FileList | null) {
    if (!files || files.length === 0) return;
    setUploadingPhoto(true);
    try {
      for (const file of Array.from(files)) {
        const { storageKey } = await uploadFileToR2(file, values.id);
        const res = await fetch(`/api/invitations/${values.id}/photos`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ storageKey }),
        });
        const photo = await res.json();
        patch({ photos: [...values.photos, { id: photo.id, url: photo.url }] });
      }
    } catch {
      setError("Foto yüklənə bilmədi");
    } finally {
      setUploadingPhoto(false);
    }
  }

  async function removePhoto(photoId: string) {
    await fetch(`/api/invitations/${values.id}/photos/${photoId}`, { method: "DELETE" });
    patch({ photos: values.photos.filter((p) => p.id !== photoId) });
  }

  async function handleMusicUpload(file: File | undefined) {
    if (!file) return;
    setUploadingMusic(true);
    try {
      const { publicUrl } = await uploadFileToR2(file, values.id);
      patch({ musicUrl: publicUrl });
    } catch {
      setError("Musiqi yüklənə bilmədi");
    } finally {
      setUploadingMusic(false);
    }
  }

  function updateTimelineItem(index: number, itemPatch: Partial<TimelineItemValue>) {
    patch({
      timelineItems: values.timelineItems.map((item, i) => (i === index ? { ...item, ...itemPatch } : item)),
    });
  }

  function updateMenuItem(index: number, itemPatch: Partial<MenuItemValue>) {
    patch({ menuItems: values.menuItems.map((item, i) => (i === index ? { ...item, ...itemPatch } : item)) });
  }

  function setCustomStyle(elementId: string, stylePatch: { color?: string; fontFamily?: string }) {
    patch({
      customStyles: {
        ...values.customStyles,
        [elementId]: { ...values.customStyles[elementId], ...stylePatch },
      },
    });
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);

    try {
      const res = await fetch(`/api/invitations/${values.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          brideName: values.brideName,
          groomName: values.groomName,
          weddingDate: new Date(values.weddingDate).toISOString(),
          venueName: values.venueName,
          venueAddress: values.venueAddress,
          storyText: values.storyText,
          language: values.language,
          musicUrl: values.musicUrl,
          giftEnabled: values.giftEnabled,
          giftIban: values.giftIban,
          giftAccountHolder: values.giftAccountHolder,
          customStyles: values.customStyles,
          timelineItems: values.timelineItems.filter((i) => i.time && i.title),
          menuItems: values.menuItems.filter((i) => i.category && i.name),
        }),
      });

      if (!res.ok) throw new Error("failed");
      router.push(`/dashboard/${values.id}`);
      router.refresh();
    } catch {
      setError("Yadda saxlanılarkən xəta baş verdi");
      setSaving(false);
    }
  }

  const customizable = getCustomizableElements(themeSchema);

  return (
    <form onSubmit={handleSave} className="space-y-10">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm text-ink/70">Gəlinin Adı</label>
          <input
            className={inputClass}
            value={values.brideName}
            onChange={(e) => patch({ brideName: e.target.value })}
          />
        </div>
        <div>
          <label className="mb-1 block text-sm text-ink/70">Bəyin Adı</label>
          <input
            className={inputClass}
            value={values.groomName}
            onChange={(e) => patch({ groomName: e.target.value })}
          />
        </div>
        <div>
          <label className="mb-1 block text-sm text-ink/70">Toy Tarixi</label>
          <input
            type="datetime-local"
            className={inputClass}
            value={values.weddingDate}
            onChange={(e) => patch({ weddingDate: e.target.value })}
          />
        </div>
        <div>
          <label className="mb-1 block text-sm text-ink/70">Dil</label>
          <select
            className={inputClass}
            value={values.language}
            onChange={(e) => patch({ language: e.target.value as "az" | "en" })}
          >
            <option value="az">Azərbaycan</option>
            <option value="en">English</option>
          </select>
        </div>
        <div>
          <label className="mb-1 block text-sm text-ink/70">Məkan Adı</label>
          <input
            className={inputClass}
            value={values.venueName}
            onChange={(e) => patch({ venueName: e.target.value })}
          />
        </div>
        <div>
          <label className="mb-1 block text-sm text-ink/70">Məkan Ünvanı</label>
          <input
            className={inputClass}
            value={values.venueAddress}
            onChange={(e) => patch({ venueAddress: e.target.value })}
          />
        </div>
      </div>

      <div>
        <label className="mb-1 block text-sm text-ink/70">Hekayəniz</label>
        <textarea
          rows={4}
          className={inputClass}
          value={values.storyText}
          onChange={(e) => patch({ storyText: e.target.value })}
        />
      </div>

      <div>
        <h3 className="mb-2 font-medium text-ink">Fotolar</h3>
        <input
          type="file"
          accept="image/*"
          multiple
          onChange={(e) => handlePhotoUpload(e.target.files)}
          disabled={uploadingPhoto}
        />
        {uploadingPhoto && <p className="mt-2 text-sm text-ink/50">Yüklənir...</p>}
        {values.photos.length > 0 && (
          <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-4">
            {values.photos.map((photo) => (
              <div key={photo.id} className="group relative aspect-square overflow-hidden rounded-lg">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={photo.url} alt="" className="h-full w-full object-cover" />
                <button
                  type="button"
                  onClick={() => removePhoto(photo.id)}
                  className="absolute right-1 top-1 rounded-full bg-black/60 p-1 text-white opacity-0 group-hover:opacity-100"
                >
                  <X size={14} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div>
        <h3 className="mb-2 font-medium text-ink">Musiqi</h3>
        {values.musicUrl ? (
          <div className="flex items-center gap-3 rounded-lg border border-ink/10 p-3">
            <audio controls src={values.musicUrl} className="h-9 flex-1" />
            <button
              type="button"
              onClick={() => patch({ musicUrl: "" })}
              className="rounded-full p-1.5 text-ink/40 hover:bg-ink/5 hover:text-brand-600"
            >
              <X size={16} />
            </button>
          </div>
        ) : (
          <input
            type="file"
            accept="audio/mpeg,audio/mp3,audio/mp4,audio/wav"
            onChange={(e) => handleMusicUpload(e.target.files?.[0])}
            disabled={uploadingMusic}
          />
        )}
      </div>

      {customizable.length > 0 && (
        <div>
          <h3 className="mb-3 font-medium text-ink">Rəng və Şrift Fərdiləşdirmə</h3>
          <div className="space-y-3">
            {customizable.map((item) => {
              const current = values.customStyles[item.elementId] ?? {};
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
      )}

      <div>
        <div className="mb-2 flex items-center justify-between">
          <h3 className="font-medium text-ink">Proqram (Timeline)</h3>
          <button
            type="button"
            onClick={() => patch({ timelineItems: [...values.timelineItems, { time: "", title: "", description: "" }] })}
            className="text-sm text-brand-600"
          >
            + Əlavə et
          </button>
        </div>
        <div className="space-y-3">
          {values.timelineItems.map((item, index) => (
            <div key={index} className="grid grid-cols-1 gap-2 sm:grid-cols-[100px_1fr_1fr_auto]">
              <input
                placeholder="Saat"
                className={inputClass}
                value={item.time}
                onChange={(e) => updateTimelineItem(index, { time: e.target.value })}
              />
              <input
                placeholder="Başlıq"
                className={inputClass}
                value={item.title}
                onChange={(e) => updateTimelineItem(index, { title: e.target.value })}
              />
              <input
                placeholder="Açıqlama (istəyə bağlı)"
                className={inputClass}
                value={item.description}
                onChange={(e) => updateTimelineItem(index, { description: e.target.value })}
              />
              <button
                type="button"
                onClick={() =>
                  patch({ timelineItems: values.timelineItems.filter((_, i) => i !== index) })
                }
                className="text-sm text-ink/40 hover:text-brand-600"
              >
                Sil
              </button>
            </div>
          ))}
        </div>
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between">
          <h3 className="font-medium text-ink">Menyu</h3>
          <button
            type="button"
            onClick={() => patch({ menuItems: [...values.menuItems, { category: "", name: "" }] })}
            className="text-sm text-brand-600"
          >
            + Əlavə et
          </button>
        </div>
        <div className="space-y-3">
          {values.menuItems.map((item, index) => (
            <div key={index} className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_1fr_auto]">
              <input
                placeholder="Kateqoriya"
                className={inputClass}
                value={item.category}
                onChange={(e) => updateMenuItem(index, { category: e.target.value })}
              />
              <input
                placeholder="Məhsulun adı"
                className={inputClass}
                value={item.name}
                onChange={(e) => updateMenuItem(index, { name: e.target.value })}
              />
              <button
                type="button"
                onClick={() => patch({ menuItems: values.menuItems.filter((_, i) => i !== index) })}
                className="text-sm text-ink/40 hover:text-brand-600"
              >
                Sil
              </button>
            </div>
          ))}
        </div>
      </div>

      <div>
        <label className="flex items-center gap-2 text-sm font-medium text-ink">
          <input
            type="checkbox"
            checked={values.giftEnabled}
            onChange={(e) => patch({ giftEnabled: e.target.checked })}
          />
          Hədiyyə / IBAN məlumatını göstər
        </label>
        {values.giftEnabled && (
          <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm text-ink/70">Hesab Sahibi</label>
              <input
                className={inputClass}
                value={values.giftAccountHolder}
                onChange={(e) => patch({ giftAccountHolder: e.target.value })}
              />
            </div>
            <div>
              <label className="mb-1 block text-sm text-ink/70">IBAN</label>
              <input
                className={inputClass}
                value={values.giftIban}
                onChange={(e) => patch({ giftIban: e.target.value })}
              />
            </div>
          </div>
        )}
      </div>

      {error && <p className="text-sm text-brand-600">{error}</p>}

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={saving}
          className="rounded-full bg-brand-500 px-8 py-3 font-medium text-white transition hover:bg-brand-600 disabled:opacity-60"
        >
          {saving ? "Yadda saxlanılır..." : "Yadda Saxla"}
        </button>
      </div>
    </form>
  );
}

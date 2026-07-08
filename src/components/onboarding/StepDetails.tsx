"use client";

import { useState } from "react";
import type { ThemeCustomizationOptions } from "@/types/theme";
import { uploadFileToR2 } from "@/lib/upload-client";
import type { DraftInvitation, DraftMenuItem, DraftPhoto, DraftTimelineItem } from "./types";

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-1 block text-sm text-ink/70">{label}</label>
      {children}
    </div>
  );
}

const inputClass =
  "w-full rounded-lg border border-ink/15 px-4 py-2.5 outline-none focus:border-brand-500";

export function StepDetails({
  draft,
  onChange,
  customization,
}: {
  draft: DraftInvitation;
  onChange: (patch: Partial<DraftInvitation>) => void;
  customization: ThemeCustomizationOptions | undefined;
}) {
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  async function handlePhotoUpload(files: FileList | null) {
    if (!files || files.length === 0) return;
    setUploading(true);
    setUploadError(null);

    try {
      for (const file of Array.from(files)) {
        const { storageKey, publicUrl } = await uploadFileToR2(file, draft.id);
        const res = await fetch(`/api/invitations/${draft.id}/photos`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ storageKey }),
        });
        const photo = await res.json();
        onChange({
          photos: [...draft.photos, { id: photo.id, storageKey, url: publicUrl } as DraftPhoto],
        });
      }
    } catch {
      setUploadError("Yükleme sırasında bir hata oluştu, tekrar deneyin.");
    } finally {
      setUploading(false);
    }
  }

  async function removePhoto(photo: DraftPhoto) {
    await fetch(`/api/invitations/${draft.id}/photos/${photo.id}`, { method: "DELETE" });
    onChange({ photos: draft.photos.filter((p) => p.id !== photo.id) });
  }

  function updateTimelineItem(index: number, patch: Partial<DraftTimelineItem>) {
    const items = [...draft.timelineItems];
    items[index] = { ...items[index], ...patch };
    onChange({ timelineItems: items });
  }

  function addTimelineItem() {
    onChange({ timelineItems: [...draft.timelineItems, { time: "", title: "" }] });
  }

  function removeTimelineItem(index: number) {
    onChange({ timelineItems: draft.timelineItems.filter((_, i) => i !== index) });
  }

  function updateMenuItem(index: number, patch: Partial<DraftMenuItem>) {
    const items = [...draft.menuItems];
    items[index] = { ...items[index], ...patch };
    onChange({ menuItems: items });
  }

  function addMenuItem() {
    onChange({ menuItems: [...draft.menuItems, { category: "", name: "" }] });
  }

  function removeMenuItem(index: number) {
    onChange({ menuItems: draft.menuItems.filter((_, i) => i !== index) });
  }

  return (
    <div className="space-y-10">
      <h2 className="font-serif text-2xl text-ink">2. Bilgilerini Gir</h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label="Gelin Adı">
          <input
            className={inputClass}
            value={draft.brideName}
            onChange={(e) => onChange({ brideName: e.target.value })}
          />
        </Field>
        <Field label="Damat Adı">
          <input
            className={inputClass}
            value={draft.groomName}
            onChange={(e) => onChange({ groomName: e.target.value })}
          />
        </Field>
        <Field label="Düğün Tarihi">
          <input
            type="datetime-local"
            className={inputClass}
            value={draft.weddingDate}
            onChange={(e) => onChange({ weddingDate: e.target.value })}
          />
        </Field>
        <Field label="Dil">
          <select
            className={inputClass}
            value={draft.language}
            onChange={(e) => onChange({ language: e.target.value as "tr" | "en" })}
          >
            <option value="tr">Türkçe</option>
            <option value="en">English</option>
          </select>
        </Field>
        <Field label="Mekan Adı">
          <input
            className={inputClass}
            value={draft.venueName}
            onChange={(e) => onChange({ venueName: e.target.value })}
          />
        </Field>
        <Field label="Mekan Adresi">
          <input
            className={inputClass}
            value={draft.venueAddress}
            onChange={(e) => onChange({ venueAddress: e.target.value })}
          />
        </Field>
      </div>

      <Field label="Hikayeniz">
        <textarea
          rows={4}
          className={inputClass}
          value={draft.storyText}
          onChange={(e) => onChange({ storyText: e.target.value })}
        />
      </Field>

      {customization && (customization.colors?.length || customization.fonts?.length) ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {customization.colors && customization.colors.length > 0 && (
            <Field label="Renk">
              <div className="flex gap-3">
                {customization.colors.map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => onChange({ primaryColor: color })}
                    className={`h-9 w-9 rounded-full border-2 ${
                      draft.primaryColor === color ? "border-ink" : "border-transparent"
                    }`}
                    style={{ backgroundColor: color }}
                    aria-label={color}
                  />
                ))}
              </div>
            </Field>
          )}
          {customization.fonts && customization.fonts.length > 0 && (
            <Field label="Font">
              <select
                className={inputClass}
                value={draft.font}
                onChange={(e) => onChange({ font: e.target.value })}
              >
                {customization.fonts.map((font) => (
                  <option key={font} value={font}>
                    {font}
                  </option>
                ))}
              </select>
            </Field>
          )}
        </div>
      ) : null}

      <div>
        <h3 className="mb-2 font-medium text-ink">Fotoğraflar</h3>
        <input
          type="file"
          accept="image/*"
          multiple
          onChange={(e) => handlePhotoUpload(e.target.files)}
          disabled={uploading}
        />
        {uploading && <p className="mt-2 text-sm text-ink/50">Yükleniyor...</p>}
        {uploadError && <p className="mt-2 text-sm text-brand-600">{uploadError}</p>}
        {draft.photos.length > 0 && (
          <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-4">
            {draft.photos.map((photo) => (
              <div key={photo.id} className="group relative aspect-square overflow-hidden rounded-lg">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={photo.url} alt="" className="h-full w-full object-cover" />
                <button
                  type="button"
                  onClick={() => removePhoto(photo)}
                  className="absolute right-1 top-1 rounded-full bg-black/60 px-2 py-0.5 text-xs text-white opacity-0 transition group-hover:opacity-100"
                >
                  Sil
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between">
          <h3 className="font-medium text-ink">Program (Timeline)</h3>
          <button type="button" onClick={addTimelineItem} className="text-sm text-brand-600">
            + Ekle
          </button>
        </div>
        <div className="space-y-3">
          {draft.timelineItems.map((item, index) => (
            <div key={index} className="grid grid-cols-1 gap-2 sm:grid-cols-[100px_1fr_1fr_auto]">
              <input
                placeholder="Saat"
                className={inputClass}
                value={item.time}
                onChange={(e) => updateTimelineItem(index, { time: e.target.value })}
              />
              <input
                placeholder="Başlık"
                className={inputClass}
                value={item.title}
                onChange={(e) => updateTimelineItem(index, { title: e.target.value })}
              />
              <input
                placeholder="Açıklama (opsiyonel)"
                className={inputClass}
                value={item.description ?? ""}
                onChange={(e) => updateTimelineItem(index, { description: e.target.value })}
              />
              <button
                type="button"
                onClick={() => removeTimelineItem(index)}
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
          <h3 className="font-medium text-ink">Menü</h3>
          <button type="button" onClick={addMenuItem} className="text-sm text-brand-600">
            + Ekle
          </button>
        </div>
        <div className="space-y-3">
          {draft.menuItems.map((item, index) => (
            <div key={index} className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_1fr_auto]">
              <input
                placeholder="Kategori (ör. Ana Yemek)"
                className={inputClass}
                value={item.category}
                onChange={(e) => updateMenuItem(index, { category: e.target.value })}
              />
              <input
                placeholder="Ürün adı"
                className={inputClass}
                value={item.name}
                onChange={(e) => updateMenuItem(index, { name: e.target.value })}
              />
              <button
                type="button"
                onClick={() => removeMenuItem(index)}
                className="text-sm text-ink/40 hover:text-brand-600"
              >
                Sil
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

"use client";

import { useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import Link from "next/link";
import { X, Image as ImageIcon, LayoutGrid, GalleryHorizontal, Sparkles } from "lucide-react";
import type { BuilderThemeSchema } from "@/lib/builder-schema";
import { getCustomizableElements } from "@/lib/customization";
import { AVAILABLE_FONTS } from "@/lib/fonts";
import { uploadFileToR2 } from "@/lib/upload-client";
import { EditLivePreview } from "@/components/dashboard/EditLivePreview";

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

type GalleryLayout = "grid" | "slider" | "polaroid";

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
  timelineEnabled: boolean;
  menuEnabled: boolean;
  mapEnabled: boolean;
  galleryLayout: GalleryLayout;
}

const inputClass =
  "w-full rounded-lg border border-ink/15 px-3.5 py-2.5 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/15";

function Toggle({ checked, onChange }: { checked: boolean; onChange: (value: boolean) => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative h-6 w-11 flex-shrink-0 rounded-full transition ${
        checked ? "bg-brand-700" : "bg-ink/15"
      }`}
    >
      <span
        className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${
          checked ? "left-5" : "left-0.5"
        }`}
      />
    </button>
  );
}

function SectionCard({
  title,
  description,
  enabled,
  onToggle,
  children,
}: {
  title: string;
  description?: string;
  enabled?: boolean;
  onToggle?: (value: boolean) => void;
  children: ReactNode;
}) {
  const collapsed = onToggle && !enabled;
  return (
    <div className="overflow-hidden rounded-2xl border border-ink/10 bg-white">
      <div className="flex items-center justify-between gap-4 bg-cream/60 px-5 py-4">
        <div>
          <p className="font-medium text-ink">{title}</p>
          {description && <p className="mt-0.5 text-xs text-ink/50">{description}</p>}
        </div>
        {onToggle && <Toggle checked={Boolean(enabled)} onChange={onToggle} />}
      </div>
      {!collapsed && <div className="space-y-4 p-5">{children}</div>}
    </div>
  );
}

const GALLERY_LAYOUTS: Array<{ value: GalleryLayout; label: string; description: string; icon: typeof LayoutGrid }> = [
  { value: "grid", label: "Şəbəkə", description: "Bərabər ölçülü kvadrat şəbəkə", icon: LayoutGrid },
  { value: "slider", label: "Slayder", description: "Üfüqi sürüşən foto lenti", icon: GalleryHorizontal },
  { value: "polaroid", label: "Polaroid", description: "Yellənmiş polaroid effekti", icon: ImageIcon },
];

export function EditInvitationForm({
  invitation,
  themeSchema,
  coupleLabel,
}: {
  invitation: InvitationValues;
  themeSchema: BuilderThemeSchema;
  coupleLabel: string;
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
    setError(null);
    try {
      for (const file of Array.from(files)) {
        const { storageKey } = await uploadFileToR2(file, values.id);
        const res = await fetch(`/api/invitations/${values.id}/photos`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ storageKey }),
        });
        const photo = await res.json();
        setValues((v) => ({ ...v, photos: [...v.photos, { id: photo.id, url: photo.url }] }));
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Foto yüklənə bilmədi");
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
    setError(null);
    try {
      const { publicUrl } = await uploadFileToR2(file, values.id);
      patch({ musicUrl: publicUrl });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Musiqi yüklənə bilmədi");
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
          timelineEnabled: values.timelineEnabled,
          menuEnabled: values.menuEnabled,
          mapEnabled: values.mapEnabled,
          galleryLayout: values.galleryLayout,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error ?? "Yadda saxlanılarkən xəta baş verdi");
      }
      router.push(`/dashboard/${values.id}`);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Yadda saxlanılarkən xəta baş verdi");
      setSaving(false);
    }
  }

  const customizable = getCustomizableElements(themeSchema);

  return (
    <div>
      <div className="sticky top-0 z-10 -mx-6 mb-8 flex items-center justify-between border-b border-ink/10 bg-cream/95 px-6 py-4 backdrop-blur">
        <div className="flex items-center gap-3">
          <Link href={`/dashboard/${values.id}`} className="text-sm text-ink/50 hover:text-ink">
            ← Dashboard
          </Link>
          <span className="text-ink/20">/</span>
          <span className="font-serif text-lg text-ink">{coupleLabel}</span>
        </div>
        <button
          type="submit"
          form="edit-invitation-form"
          disabled={saving}
          className="rounded-full bg-brand-700 px-6 py-2.5 text-sm font-medium text-white transition hover:bg-brand-800 disabled:opacity-60"
        >
          {saving ? "Yadda saxlanılır..." : "Yadda Saxla"}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_420px]">
        <form id="edit-invitation-form" onSubmit={handleSave} className="space-y-5">
          <SectionCard title="Adlar & Dil">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-ink/50">Gəlinin Adı</label>
                <input
                  className={inputClass}
                  value={values.brideName}
                  onChange={(e) => patch({ brideName: e.target.value })}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-ink/50">Bəyin Adı</label>
                <input
                  className={inputClass}
                  value={values.groomName}
                  onChange={(e) => patch({ groomName: e.target.value })}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-ink/50">Dil</label>
                <select
                  className={inputClass}
                  value={values.language}
                  onChange={(e) => patch({ language: e.target.value as "az" | "en" })}
                >
                  <option value="az">Azərbaycan</option>
                  <option value="en">English</option>
                </select>
              </div>
            </div>
          </SectionCard>

          <SectionCard title="Toy Tarixi">
            <input
              type="datetime-local"
              className={inputClass}
              value={values.weddingDate}
              onChange={(e) => patch({ weddingDate: e.target.value })}
            />
          </SectionCard>

          <SectionCard title="Hekayəniz" description="İstəyə bağlı, boş buraxsanız görünməz">
            <textarea
              rows={4}
              className={inputClass}
              value={values.storyText}
              onChange={(e) => patch({ storyText: e.target.value })}
            />
          </SectionCard>

          <SectionCard
            title="Məkan"
            description="Xəritə və ünvan bölməsi"
            enabled={values.mapEnabled}
            onToggle={(v) => patch({ mapEnabled: v })}
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-ink/50">Məkan Adı</label>
                <input
                  className={inputClass}
                  value={values.venueName}
                  onChange={(e) => patch({ venueName: e.target.value })}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-ink/50">Məkan Ünvanı</label>
                <input
                  className={inputClass}
                  value={values.venueAddress}
                  onChange={(e) => patch({ venueAddress: e.target.value })}
                />
              </div>
            </div>
          </SectionCard>

          <SectionCard title="Qalereya" description="Foto yükləyin və dizayn variantı seçin">
            <div>
              <label className="mb-2 block text-xs font-medium text-ink/50">Dizayn</label>
              <div className="grid grid-cols-3 gap-2">
                {GALLERY_LAYOUTS.map((opt) => {
                  const Icon = opt.icon;
                  const active = values.galleryLayout === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => patch({ galleryLayout: opt.value })}
                      className={`flex flex-col items-center gap-1.5 rounded-xl border p-3 text-center transition ${
                        active
                          ? "border-brand-500 bg-brand-50 text-brand-700"
                          : "border-ink/10 text-ink/60 hover:bg-ink/5"
                      }`}
                    >
                      <Icon size={18} />
                      <span className="text-xs font-medium">{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="mb-2 block text-xs font-medium text-ink/50">Fotolar</label>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={(e) => handlePhotoUpload(e.target.files)}
                disabled={uploadingPhoto}
                className="text-sm"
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
          </SectionCard>

          <SectionCard title="Musiqi" description="Fon musiqisi (istəyə bağlı)">
            {values.musicUrl ? (
              <div className="flex items-center gap-3 rounded-lg border border-ink/10 p-3">
                <audio controls src={values.musicUrl} className="h-9 flex-1" />
                <button
                  type="button"
                  onClick={() => patch({ musicUrl: "" })}
                  className="rounded-full p-1.5 text-ink/40 hover:bg-ink/5 hover:text-blush-600"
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
                className="text-sm"
              />
            )}
            {uploadingMusic && <p className="text-sm text-ink/50">Yüklənir...</p>}
          </SectionCard>

          <SectionCard
            title="Proqram"
            description="Toy günü cədvəli"
            enabled={values.timelineEnabled}
            onToggle={(v) => patch({ timelineEnabled: v })}
          >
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
                    className="text-sm text-ink/40 hover:text-blush-600"
                  >
                    Sil
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() =>
                  patch({ timelineItems: [...values.timelineItems, { time: "", title: "", description: "" }] })
                }
                className="text-sm font-medium text-brand-700"
              >
                + Əlavə et
              </button>
            </div>
          </SectionCard>

          <SectionCard
            title="Menyu"
            description="Yemək siyahısı"
            enabled={values.menuEnabled}
            onToggle={(v) => patch({ menuEnabled: v })}
          >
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
                    className="text-sm text-ink/40 hover:text-blush-600"
                  >
                    Sil
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() => patch({ menuItems: [...values.menuItems, { category: "", name: "" }] })}
                className="text-sm font-medium text-brand-700"
              >
                + Əlavə et
              </button>
            </div>
          </SectionCard>

          <SectionCard
            title="Hədiyyə"
            description="IBAN məlumatını göstər"
            enabled={values.giftEnabled}
            onToggle={(v) => patch({ giftEnabled: v })}
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-ink/50">Hesab Sahibi</label>
                <input
                  className={inputClass}
                  value={values.giftAccountHolder}
                  onChange={(e) => patch({ giftAccountHolder: e.target.value })}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-ink/50">IBAN</label>
                <input
                  className={inputClass}
                  value={values.giftIban}
                  onChange={(e) => patch({ giftIban: e.target.value })}
                />
              </div>
            </div>
          </SectionCard>

          {customizable.length > 0 && (
            <SectionCard title="Rəng & Şrift" description="Dizaynı fərdiləşdirin">
              <div className="space-y-3">
                {customizable.map((item) => {
                  const current = values.customStyles[item.elementId] ?? {};
                  return (
                    <div
                      key={item.elementId}
                      className="flex flex-wrap items-center gap-4 rounded-lg border border-ink/10 p-3"
                    >
                      <span className="flex min-w-[120px] flex-1 items-center gap-1.5 text-sm text-ink/70">
                        <Sparkles size={13} className="text-ink/30" />
                        {item.label}
                      </span>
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
            </SectionCard>
          )}

          {error && (
            <p className="rounded-lg border border-blush-200 bg-blush-50 px-3 py-2 text-sm text-blush-600">
              {error}
            </p>
          )}
        </form>

        <div className="lg:sticky lg:top-24 lg:self-start">
          <p className="mb-3 text-xs font-medium uppercase tracking-wide text-ink/40">Canlı Önbaxış</p>
          <div className="overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-xl shadow-brand-900/5">
            <EditLivePreview values={values} themeSchema={themeSchema} />
          </div>
          <p className="mt-2 text-center text-xs text-ink/40">
            Bəzi elementlər tam dəvətnamə linkində fərqli görünə bilər.
          </p>
        </div>
      </div>
    </div>
  );
}

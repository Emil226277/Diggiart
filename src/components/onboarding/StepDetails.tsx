"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useOnboardingStore } from "@/lib/onboarding-store";
import type { BuilderThemeSchema } from "@/lib/builder-schema";
import { detailsFormSchema, type DetailsFormValues } from "./details-schema";
import { PhotoUploader } from "./PhotoUploader";
import { MusicUploader } from "./MusicUploader";
import { CustomizationPanel } from "./CustomizationPanel";

const inputClass =
  "w-full rounded-lg border border-ink/15 px-4 py-2.5 outline-none focus:border-brand-500";

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="mb-1 block text-sm text-ink/70">{label}</label>
      {children}
      {error && <p className="mt-1 text-xs text-brand-600">{error}</p>}
    </div>
  );
}

export function StepDetails() {
  const theme = useOnboardingStore((s) => s.theme);
  const setStep = useOnboardingStore((s) => s.setStep);
  const updateDetails = useOnboardingStore((s) => s.updateDetails);

  const brideName = useOnboardingStore((s) => s.brideName);
  const groomName = useOnboardingStore((s) => s.groomName);
  const weddingDate = useOnboardingStore((s) => s.weddingDate);
  const venueName = useOnboardingStore((s) => s.venueName);
  const venueAddress = useOnboardingStore((s) => s.venueAddress);
  const storyText = useOnboardingStore((s) => s.storyText);
  const language = useOnboardingStore((s) => s.language);
  const giftEnabled = useOnboardingStore((s) => s.giftEnabled);
  const giftIban = useOnboardingStore((s) => s.giftIban);
  const giftAccountHolder = useOnboardingStore((s) => s.giftAccountHolder);

  const timelineItems = useOnboardingStore((s) => s.timelineItems);
  const addTimelineItem = useOnboardingStore((s) => s.addTimelineItem);
  const updateTimelineItem = useOnboardingStore((s) => s.updateTimelineItem);
  const removeTimelineItem = useOnboardingStore((s) => s.removeTimelineItem);

  const menuItems = useOnboardingStore((s) => s.menuItems);
  const addMenuItem = useOnboardingStore((s) => s.addMenuItem);
  const updateMenuItem = useOnboardingStore((s) => s.updateMenuItem);
  const removeMenuItem = useOnboardingStore((s) => s.removeMenuItem);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<DetailsFormValues>({
    resolver: zodResolver(detailsFormSchema),
    defaultValues: {
      brideName,
      groomName,
      weddingDate,
      venueName,
      venueAddress,
      storyText,
      language,
      giftEnabled,
      giftIban,
      giftAccountHolder,
    },
  });

  const giftEnabledValue = watch("giftEnabled");

  function onSubmit(data: DetailsFormValues) {
    updateDetails(data);
    setStep(3);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-10">
      <h2 className="font-serif text-2xl text-ink">Məlumatlarını Daxil Et</h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label="Gəlinin Adı" error={errors.brideName?.message}>
          <input className={inputClass} {...register("brideName")} />
        </Field>
        <Field label="Bəyin Adı" error={errors.groomName?.message}>
          <input className={inputClass} {...register("groomName")} />
        </Field>
        <Field label="Toy Tarixi" error={errors.weddingDate?.message}>
          <input type="datetime-local" className={inputClass} {...register("weddingDate")} />
        </Field>
        <Field label="Dil">
          <select className={inputClass} {...register("language")}>
            <option value="az">Azərbaycan</option>
            <option value="en">English</option>
          </select>
        </Field>
        <Field label="Məkan Adı">
          <input className={inputClass} {...register("venueName")} />
        </Field>
        <Field label="Məkan Ünvanı">
          <input className={inputClass} {...register("venueAddress")} />
        </Field>
      </div>

      <Field label="Hekayəniz">
        <textarea rows={4} className={inputClass} {...register("storyText")} />
      </Field>

      <div>
        <h3 className="mb-2 font-medium text-ink">Fotolar</h3>
        <PhotoUploader />
      </div>

      <div>
        <h3 className="mb-2 font-medium text-ink">Musiqi</h3>
        <MusicUploader />
      </div>

      <CustomizationPanel schema={theme?.publishedSchema as BuilderThemeSchema | null} />

      <div>
        <div className="mb-2 flex items-center justify-between">
          <h3 className="font-medium text-ink">Proqram (Timeline)</h3>
          <button type="button" onClick={addTimelineItem} className="text-sm text-brand-600">
            + Əlavə et
          </button>
        </div>
        <div className="space-y-3">
          {timelineItems.map((item, index) => (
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
          <h3 className="font-medium text-ink">Menyu</h3>
          <button type="button" onClick={addMenuItem} className="text-sm text-brand-600">
            + Əlavə et
          </button>
        </div>
        <div className="space-y-3">
          {menuItems.map((item, index) => (
            <div key={index} className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_1fr_auto]">
              <input
                placeholder="Kateqoriya (məs. Əsas yemək)"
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
                onClick={() => removeMenuItem(index)}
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
          <input type="checkbox" {...register("giftEnabled")} />
          Hədiyyə / IBAN məlumatını göstər
        </label>
        {giftEnabledValue && (
          <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Hesab Sahibi">
              <input className={inputClass} {...register("giftAccountHolder")} />
            </Field>
            <Field label="IBAN">
              <input className={inputClass} {...register("giftIban")} />
            </Field>
          </div>
        )}
      </div>

      <div className="flex justify-between">
        <button type="button" onClick={() => setStep(1)} className="text-ink/50 hover:text-ink">
          Geri
        </button>
        <button
          type="submit"
          className="rounded-full bg-brand-500 px-8 py-3 font-medium text-white transition hover:bg-brand-600"
        >
          Davam Et
        </button>
      </div>
    </form>
  );
}

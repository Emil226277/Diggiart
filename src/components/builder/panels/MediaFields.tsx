"use client";

import type { ElementStyle } from "@/lib/builder-schema";
import { UploadField } from "./UploadField";

const inputClass =
  "w-full rounded-md border border-ink/15 px-2.5 py-1.5 text-sm outline-none focus:border-brand-500";

export function MediaFields({
  kind,
  boundTo,
  src,
  style,
  onSrcChange,
  onStyleChange,
}: {
  kind: "image" | "video";
  boundTo: string | null;
  src: string;
  style: ElementStyle;
  onSrcChange: (src: string) => void;
  onStyleChange: (patch: Partial<ElementStyle>) => void;
}) {
  return (
    <div className="space-y-3">
      {boundTo ? (
        <p className="rounded-md bg-ink/5 p-2 text-xs text-ink/50">
          Bu element müştəri məlumatına bağlıdır, yüklənən fayl istifadə olunmur.
        </p>
      ) : (
        <div>
          <label className="mb-1 block text-xs text-ink/50">{kind === "image" ? "Şəkil" : "Video"}</label>
          <UploadField kind={kind} value={src} onChange={onSrcChange} />
        </div>
      )}

      {kind === "image" && (
        <div>
          <label className="mb-1 block text-xs text-ink/50">Sığdırma</label>
          <select
            className={inputClass}
            value={style.objectFit ?? "cover"}
            onChange={(e) => onStyleChange({ objectFit: e.target.value as ElementStyle["objectFit"] })}
          >
            <option value="cover">Kəs (cover)</option>
            <option value="contain">Sığdır (contain)</option>
            <option value="fill">Doldur (fill)</option>
          </select>
        </div>
      )}

      <div>
        <label className="mb-1 block text-xs text-ink/50">Küncün Yumruluğu ({style.borderRadius ?? 0}px)</label>
        <input
          type="range"
          min={0}
          max={200}
          value={style.borderRadius ?? 0}
          onChange={(e) => onStyleChange({ borderRadius: Number(e.target.value) })}
          className="w-full"
        />
      </div>

      <div>
        <label className="mb-1 block text-xs text-ink/50">
          Şəffaflıq ({Math.round((style.opacity ?? 1) * 100)}%)
        </label>
        <input
          type="range"
          min={0}
          max={1}
          step={0.05}
          value={style.opacity ?? 1}
          onChange={(e) => onStyleChange({ opacity: Number(e.target.value) })}
          className="w-full"
        />
      </div>
    </div>
  );
}

"use client";

import type { ElementStyle } from "@/lib/builder-schema";

const inputClass =
  "w-full rounded-md border border-ink/15 px-2.5 py-1.5 text-sm outline-none focus:border-brand-500";

export function ButtonFields({
  href,
  style,
  onHrefChange,
  onStyleChange,
}: {
  href: string;
  style: ElementStyle;
  onHrefChange: (href: string) => void;
  onStyleChange: (patch: Partial<ElementStyle>) => void;
}) {
  return (
    <div className="space-y-3">
      <div>
        <label className="mb-1 block text-xs text-ink/50">Link (ör. #rsvp)</label>
        <input
          value={href}
          onChange={(e) => onHrefChange(e.target.value)}
          className={inputClass}
          placeholder="#rsvp"
        />
      </div>
      <div>
        <label className="mb-1 block text-xs text-ink/50">Arka Plan Rengi</label>
        <input
          type="color"
          className="h-9 w-full rounded-md border border-ink/15"
          value={style.backgroundColor ?? "#c94a5c"}
          onChange={(e) => onStyleChange({ backgroundColor: e.target.value })}
        />
      </div>
      <div>
        <label className="mb-1 block text-xs text-ink/50">Metin Rengi</label>
        <input
          type="color"
          className="h-9 w-full rounded-md border border-ink/15"
          value={style.textColor ?? "#ffffff"}
          onChange={(e) => onStyleChange({ textColor: e.target.value })}
        />
      </div>
      <div>
        <label className="mb-1 block text-xs text-ink/50">
          Köşe Yuvarlaklığı ({style.borderRadius ?? 999}px)
        </label>
        <input
          type="range"
          min={0}
          max={999}
          value={style.borderRadius ?? 999}
          onChange={(e) => onStyleChange({ borderRadius: Number(e.target.value) })}
          className="w-full"
        />
      </div>
      <div>
        <label className="mb-1 block text-xs text-ink/50">Yazı Boyutu</label>
        <input
          type="number"
          className={inputClass}
          value={style.fontSize ?? 16}
          onChange={(e) => onStyleChange({ fontSize: Number(e.target.value) })}
        />
      </div>
    </div>
  );
}

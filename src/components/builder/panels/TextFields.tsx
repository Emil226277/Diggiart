"use client";

import type { ElementStyle } from "@/lib/builder-schema";

const FONTS = ["Inter", "Cormorant Garamond", "Playfair Display", "Great Vibes", "Montserrat", "Georgia"];
const inputClass =
  "w-full rounded-md border border-ink/15 px-2.5 py-1.5 text-sm outline-none focus:border-brand-500";

export function TextFields({
  style,
  onChange,
}: {
  style: ElementStyle;
  onChange: (patch: Partial<ElementStyle>) => void;
}) {
  return (
    <div className="space-y-3">
      <div>
        <label className="mb-1 block text-xs text-ink/50">Font Ailesi</label>
        <select
          className={inputClass}
          value={style.fontFamily ?? "Inter"}
          onChange={(e) => onChange({ fontFamily: e.target.value })}
        >
          {FONTS.map((f) => (
            <option key={f} value={f}>
              {f}
            </option>
          ))}
        </select>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="mb-1 block text-xs text-ink/50">Boyut</label>
          <input
            type="number"
            className={inputClass}
            value={style.fontSize ?? 16}
            onChange={(e) => onChange({ fontSize: Number(e.target.value) })}
          />
        </div>
        <div>
          <label className="mb-1 block text-xs text-ink/50">Kalınlık</label>
          <select
            className={inputClass}
            value={style.fontWeight ?? 400}
            onChange={(e) => onChange({ fontWeight: Number(e.target.value) })}
          >
            {[300, 400, 500, 600, 700].map((w) => (
              <option key={w} value={w}>
                {w}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label className="mb-1 block text-xs text-ink/50">Renk</label>
        <input
          type="color"
          className="h-9 w-full rounded-md border border-ink/15"
          value={style.color ?? "#2b2320"}
          onChange={(e) => onChange({ color: e.target.value })}
        />
      </div>
      <div>
        <label className="mb-1 block text-xs text-ink/50">Hizalama</label>
        <div className="flex gap-1.5">
          {(["left", "center", "right"] as const).map((align) => (
            <button
              key={align}
              type="button"
              onClick={() => onChange({ align })}
              className={`flex-1 rounded-md border px-2 py-1.5 text-xs ${
                (style.align ?? "center") === align
                  ? "border-brand-500 bg-brand-50 text-brand-600"
                  : "border-ink/15 text-ink/60 hover:bg-ink/5"
              }`}
            >
              {align === "left" ? "Sol" : align === "center" ? "Orta" : "Sağ"}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

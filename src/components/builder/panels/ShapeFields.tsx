"use client";

import type { ElementStyle } from "@/lib/builder-schema";

const inputClass =
  "w-full rounded-md border border-ink/15 px-2.5 py-1.5 text-sm outline-none focus:border-brand-500";

export function ShapeFields({
  style,
  onChange,
}: {
  style: ElementStyle;
  onChange: (patch: Partial<ElementStyle>) => void;
}) {
  return (
    <div className="space-y-3">
      <div>
        <label className="mb-1 block text-xs text-ink/50">Forma Tipi</label>
        <select
          className={inputClass}
          value={style.shapeType ?? "rectangle"}
          onChange={(e) => onChange({ shapeType: e.target.value as ElementStyle["shapeType"] })}
        >
          <option value="rectangle">Düzbucaqlı</option>
          <option value="circle">Dairə</option>
          <option value="line">Xətt</option>
          <option value="triangle">Üçbucaq</option>
          <option value="diamond">Romb</option>
          <option value="arch">Tağ (Arch)</option>
        </select>
      </div>
      <div>
        <label className="mb-1 block text-xs text-ink/50">Rəng</label>
        <input
          type="color"
          className="h-9 w-full rounded-md border border-ink/15"
          value={style.fill ?? "#c94a5c"}
          onChange={(e) => onChange({ fill: e.target.value })}
        />
      </div>
      {style.shapeType !== "line" && (
        <>
          <div>
            <label className="mb-1 block text-xs text-ink/50">Kənarlıq Rəngi</label>
            <input
              type="color"
              className="h-9 w-full rounded-md border border-ink/15"
              value={style.strokeColor ?? "#2b2320"}
              onChange={(e) => onChange({ strokeColor: e.target.value })}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-ink/50">
              Kənarlıq Qalınlığı ({style.strokeWidth ?? 0}px)
            </label>
            <input
              type="range"
              min={0}
              max={20}
              value={style.strokeWidth ?? 0}
              onChange={(e) => onChange({ strokeWidth: Number(e.target.value) })}
              className="w-full"
            />
          </div>
        </>
      )}
      {style.shapeType === "rectangle" && (
        <div>
          <label className="mb-1 block text-xs text-ink/50">
            Küncün Yumruluğu ({style.borderRadius ?? 0}px)
          </label>
          <input
            type="range"
            min={0}
            max={100}
            value={style.borderRadius ?? 0}
            onChange={(e) => onChange({ borderRadius: Number(e.target.value) })}
            className="w-full"
          />
        </div>
      )}
    </div>
  );
}

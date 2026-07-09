"use client";

import type { ElementStyle } from "@/lib/builder-schema";
import { IconPicker } from "./IconPicker";

export function IconFields({
  style,
  onChange,
}: {
  style: ElementStyle;
  onChange: (patch: Partial<ElementStyle>) => void;
}) {
  return (
    <div className="space-y-3">
      <div>
        <label className="mb-1 block text-xs text-ink/50">İkon</label>
        <IconPicker value={style.iconName ?? "Heart"} onChange={(iconName) => onChange({ iconName })} />
      </div>
      <div>
        <label className="mb-1 block text-xs text-ink/50">Rəng</label>
        <input
          type="color"
          className="h-9 w-full rounded-md border border-ink/15"
          value={style.iconColor ?? "#c94a5c"}
          onChange={(e) => onChange({ iconColor: e.target.value })}
        />
      </div>
    </div>
  );
}

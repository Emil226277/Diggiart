"use client";

import { useDraggable } from "@dnd-kit/core";
import { Type, ImageIcon, Smile, Square, Video, MousePointerClick, MoveHorizontal, type LucideIcon } from "lucide-react";
import { ELEMENT_TYPES, ELEMENT_TYPE_LABELS, type ElementType } from "@/lib/builder-schema";

export const PALETTE_ICONS: Record<ElementType, LucideIcon> = {
  text: Type,
  image: ImageIcon,
  icon: Smile,
  shape: Square,
  video: Video,
  button: MousePointerClick,
  spacer: MoveHorizontal,
};

function PaletteItem({ type }: { type: ElementType }) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `palette-${type}`,
    data: { source: "palette", elementType: type },
  });
  const Icon = PALETTE_ICONS[type];

  return (
    <button
      ref={setNodeRef}
      type="button"
      {...listeners}
      {...attributes}
      className={`flex touch-none flex-col items-center justify-center gap-2 rounded-lg border border-ink/10 p-4 text-xs text-ink/70 hover:border-brand-300 hover:bg-brand-50 ${
        isDragging ? "opacity-30" : ""
      }`}
    >
      <Icon size={20} />
      {ELEMENT_TYPE_LABELS[type]}
    </button>
  );
}

export function ElementsPalette() {
  return (
    <div>
      <p className="mb-3 text-xs text-ink/40">Sürükləyib canvas&apos;a buraxın.</p>
      <div className="grid grid-cols-2 gap-2">
        {ELEMENT_TYPES.map((type) => (
          <PaletteItem key={type} type={type} />
        ))}
      </div>
    </div>
  );
}

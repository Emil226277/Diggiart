"use client";

import { useState } from "react";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import { SortableContext, arrayMove, useSortable, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Eye, EyeOff, Copy, Trash2, GripVertical, Plus } from "lucide-react";
import { useBuilderStore } from "@/lib/builder-store";
import { SECTION_TYPES, SECTION_TYPE_LABELS, type Section } from "@/lib/builder-schema";

function SortableSectionRow({
  section,
  selected,
  onSelect,
}: {
  section: Section;
  selected: boolean;
  onSelect: () => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: section.id,
  });
  const toggleVisibility = useBuilderStore((s) => s.toggleSectionVisibility);
  const duplicateSection = useBuilderStore((s) => s.duplicateSection);
  const removeSection = useBuilderStore((s) => s.removeSection);

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`mb-2 flex items-center gap-1.5 rounded-lg border p-2 ${
        selected ? "border-brand-500 bg-brand-50" : "border-ink/10 bg-white"
      }`}
    >
      <button
        type="button"
        {...attributes}
        {...listeners}
        className="cursor-grab touch-none text-ink/30 active:cursor-grabbing"
      >
        <GripVertical size={16} />
      </button>
      <button type="button" onClick={onSelect} className="flex-1 truncate text-left text-sm">
        <span className="font-medium text-ink">{SECTION_TYPE_LABELS[section.type]}</span>
        <span className="ml-1 text-xs text-ink/40">· {section.elements.length} element</span>
      </button>
      <button
        type="button"
        onClick={() => toggleVisibility(section.id)}
        title={section.hidden ? "Göstər" : "Gizlət"}
        className="rounded p-1 hover:bg-ink/5"
      >
        {section.hidden ? <EyeOff size={15} className="text-ink/30" /> : <Eye size={15} className="text-ink/50" />}
      </button>
      <button
        type="button"
        onClick={() => duplicateSection(section.id)}
        title="Kopyala"
        className="rounded p-1 hover:bg-ink/5"
      >
        <Copy size={15} className="text-ink/50" />
      </button>
      <button
        type="button"
        onClick={() => removeSection(section.id)}
        title="Sil"
        className="rounded p-1 hover:bg-ink/5"
      >
        <Trash2 size={15} className="text-brand-500" />
      </button>
    </div>
  );
}

export function SectionsTab() {
  const sections = useBuilderStore((s) => s.schema.sections);
  const selectedSectionId = useBuilderStore((s) => s.selectedSectionId);
  const selectSection = useBuilderStore((s) => s.selectSection);
  const addSection = useBuilderStore((s) => s.addSection);
  const reorderSections = useBuilderStore((s) => s.reorderSections);
  const [showTypePicker, setShowTypePicker] = useState(false);

  const sorted = [...sections].sort((a, b) => a.order - b.order);
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 4 } }));

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIndex = sorted.findIndex((s) => s.id === active.id);
    const newIndex = sorted.findIndex((s) => s.id === over.id);
    reorderSections(arrayMove(sorted, oldIndex, newIndex).map((s) => s.id));
  }

  return (
    <div>
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={sorted.map((s) => s.id)} strategy={verticalListSortingStrategy}>
          {sorted.map((section) => (
            <SortableSectionRow
              key={section.id}
              section={section}
              selected={section.id === selectedSectionId}
              onSelect={() => selectSection(section.id)}
            />
          ))}
        </SortableContext>
      </DndContext>

      {sorted.length === 0 && <p className="mb-3 text-sm text-ink/40">Hələ bölmə yoxdur.</p>}

      <div className="relative">
        <button
          type="button"
          onClick={() => setShowTypePicker((v) => !v)}
          className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-dashed border-ink/20 py-2.5 text-sm text-ink/60 hover:border-brand-400 hover:text-brand-600"
        >
          <Plus size={15} /> Bölmə əlavə et
        </button>
        {showTypePicker && (
          <div className="absolute z-10 mt-1 w-full rounded-lg border border-ink/10 bg-white p-1 shadow-lg">
            {SECTION_TYPES.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => {
                  addSection(type);
                  setShowTypePicker(false);
                }}
                className="block w-full rounded-md px-3 py-2 text-left text-sm hover:bg-ink/5"
              >
                {SECTION_TYPE_LABELS[type]}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

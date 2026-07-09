"use client";

import { useEffect, useState } from "react";
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from "@dnd-kit/core";
import { useBuilderStore } from "@/lib/builder-store";
import { ELEMENT_TYPE_LABELS, type ElementType } from "@/lib/builder-schema";
import { useAutosave } from "./useAutosave";
import { Toolbar } from "./Toolbar";
import { LeftPanel } from "./panels/LeftPanel";
import { PALETTE_ICONS } from "./panels/ElementsPalette";
import { Canvas, CANVAS_DROPPABLE_ID } from "./Canvas";
import { RightPanel } from "./panels/RightPanel";

const EDITABLE_TAGS = new Set(["INPUT", "TEXTAREA", "SELECT"]);

export function BuilderLayout({ themeStatus }: { themeStatus: string }) {
  useAutosave();

  const selectedElementId = useBuilderStore((s) => s.selectedElementId);
  const selectedSectionId = useBuilderStore((s) => s.selectedSectionId);
  const moveSelectedElement = useBuilderStore((s) => s.moveSelectedElement);
  const removeSelectedElement = useBuilderStore((s) => s.removeSelectedElement);
  const addElement = useBuilderStore((s) => s.addElement);
  const undo = useBuilderStore((s) => s.undo);
  const redo = useBuilderStore((s) => s.redo);
  const [draggingType, setDraggingType] = useState<ElementType | null>(null);

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 4 } }));

  function handleDragStart(event: DragStartEvent) {
    const data = event.active.data.current as { source?: string; elementType?: ElementType } | undefined;
    if (data?.source === "palette" && data.elementType) {
      setDraggingType(data.elementType);
    }
  }

  function handleDragEnd(event: DragEndEvent) {
    setDraggingType(null);
    const { active, over } = event;
    if (!over || over.id !== CANVAS_DROPPABLE_ID || !selectedSectionId) return;

    const data = active.data.current as { source?: string; elementType?: ElementType } | undefined;
    if (data?.source !== "palette" || !data.elementType) return;

    const overRect = over.rect;
    const activeRect = active.rect.current.translated ?? active.rect.current.initial;
    if (!overRect || !activeRect) return;

    const x = Math.max(0, Math.round(activeRect.left - overRect.left));
    const y = Math.max(0, Math.round(activeRect.top - overRect.top));

    addElement(selectedSectionId, data.elementType, { x, y });
  }

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      if (target && (EDITABLE_TAGS.has(target.tagName) || target.isContentEditable)) return;

      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "z") {
        event.preventDefault();
        if (event.shiftKey) redo();
        else undo();
        return;
      }

      if (!selectedElementId) return;

      if (event.key === "Delete" || event.key === "Backspace") {
        event.preventDefault();
        removeSelectedElement();
        return;
      }

      const step = event.shiftKey ? 10 : 1;
      if (event.key === "ArrowUp") {
        event.preventDefault();
        moveSelectedElement(0, -step);
      } else if (event.key === "ArrowDown") {
        event.preventDefault();
        moveSelectedElement(0, step);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        moveSelectedElement(-step, 0);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        moveSelectedElement(step, 0);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedElementId, moveSelectedElement, removeSelectedElement, undo, redo]);

  const DraggingIcon = draggingType ? PALETTE_ICONS[draggingType] : null;

  return (
    <div className="flex h-screen flex-col bg-ink/5 text-ink">
      <Toolbar themeStatus={themeStatus} />
      <DndContext sensors={sensors} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
        <div className="flex flex-1 overflow-hidden">
          <LeftPanel />
          <Canvas />
          <RightPanel />
        </div>
        <DragOverlay>
          {draggingType && DraggingIcon ? (
            <div className="flex items-center gap-2 rounded-lg border border-brand-300 bg-white px-3 py-2 text-xs shadow-lg">
              <DraggingIcon size={16} />
              {ELEMENT_TYPE_LABELS[draggingType]}
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>
    </div>
  );
}

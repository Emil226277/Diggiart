"use client";

import { useState } from "react";
import { useDroppable } from "@dnd-kit/core";
import { useBuilderStore } from "@/lib/builder-store";
import { getCanvasWidth } from "@/lib/canvas";
import type { EdgeGuide } from "@/lib/snap";
import { CanvasElement } from "./CanvasElement";

export const CANVAS_DROPPABLE_ID = "canvas-drop-zone";

function getBackgroundStyle(background: { type: string; value: string }) {
  if (background.type === "color") return { backgroundColor: background.value || "#ffffff" };
  if (background.type === "image" && background.value) {
    return {
      backgroundImage: `url(${background.value})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
    };
  }
  return {};
}

export function Canvas() {
  const sections = useBuilderStore((s) => s.schema.sections);
  const selectedSectionId = useBuilderStore((s) => s.selectedSectionId);
  const clearSelection = useBuilderStore((s) => s.clearSelection);
  const device = useBuilderStore((s) => s.device);
  const [guides, setGuides] = useState<EdgeGuide[]>([]);

  const section = sections.find((s) => s.id === selectedSectionId);
  const canvasWidth = getCanvasWidth(device);
  const { setNodeRef, isOver } = useDroppable({ id: CANVAS_DROPPABLE_ID });

  if (!section) {
    return (
      <div className="flex flex-1 items-center justify-center bg-ink/5 text-sm text-ink/40">
        Redaktə etmək üçün sol paneldən bir bölmə seçin və ya yeni bölmə əlavə edin.
      </div>
    );
  }

  const isVideoBackground = section.background.type === "video" && section.background.value;

  return (
    <div className="flex flex-1 flex-col items-center overflow-auto bg-ink/10 p-10">
      <div
        ref={setNodeRef}
        onClick={() => clearSelection()}
        style={{
          position: "relative",
          width: canvasWidth,
          height: section.height || "100vh",
          overflow: "hidden",
          flexShrink: 0,
          ...getBackgroundStyle(section.background),
        }}
        className={`rounded-md shadow-xl ${isOver ? "ring-2 ring-brand-400" : ""}`}
      >
        {isVideoBackground && (
          <video
            src={section.background.value}
            autoPlay
            muted
            loop
            playsInline
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", zIndex: 0 }}
          />
        )}

        {section.elements
          .filter((element) => !(device === "mobile" && element.hideOnMobile))
          .map((element) => (
            <CanvasElement
              key={element.id}
              sectionId={section.id}
              element={element}
              siblings={section.elements}
              onGuides={setGuides}
            />
          ))}

        {guides.map((guide, index) =>
          guide.orientation === "vertical" ? (
            <div
              key={index}
              style={{
                position: "absolute",
                top: 0,
                bottom: 0,
                left: guide.position,
                width: 0,
                borderLeft: "1px dashed #ef4444",
                zIndex: 9999,
                pointerEvents: "none",
              }}
            />
          ) : (
            <div
              key={index}
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: guide.position,
                height: 0,
                borderTop: "1px dashed #ef4444",
                zIndex: 9999,
                pointerEvents: "none",
              }}
            />
          ),
        )}

        {section.elements.length === 0 && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center text-sm text-ink/30">
            Elementlər sekməsindən sürükləyib buraxın
          </div>
        )}
      </div>
    </div>
  );
}

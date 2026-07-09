"use client";

import { useEffect, useRef, useState } from "react";
import { Rnd } from "react-rnd";
import { RotateCw } from "lucide-react";
import type { ThemeElement } from "@/lib/builder-schema";
import { useBuilderStore } from "@/lib/builder-store";
import { computeSnap, type Box, type EdgeGuide } from "@/lib/snap";
import { getDemoBoundData } from "@/lib/demo-bound-data";
import { ElementContent } from "@/components/theme-elements";

export function CanvasElement({
  sectionId,
  element,
  siblings,
  onGuides,
}: {
  sectionId: string;
  element: ThemeElement;
  siblings: ThemeElement[];
  onGuides: (guides: EdgeGuide[]) => void;
}) {
  const selectedElementId = useBuilderStore((s) => s.selectedElementId);
  const selectElement = useBuilderStore((s) => s.selectElement);
  const updateElement = useBuilderStore((s) => s.updateElement);
  const selected = selectedElementId === element.id;

  const [livePosition, setLivePosition] = useState({ x: element.position.x, y: element.position.y });
  const [liveSize, setLiveSize] = useState({
    width: element.position.width,
    height: element.position.height,
  });
  const [liveRotate, setLiveRotate] = useState(element.position.rotate);
  const [rotating, setRotating] = useState(false);
  const boxRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setLivePosition({ x: element.position.x, y: element.position.y });
    setLiveSize({ width: element.position.width, height: element.position.height });
    setLiveRotate(element.position.rotate);
  }, [element.position.x, element.position.y, element.position.width, element.position.height, element.position.rotate]);

  const siblingBoxes: Box[] = siblings
    .filter((s) => s.id !== element.id)
    .map((s) => ({ x: s.position.x, y: s.position.y, width: s.position.width, height: s.position.height }));

  function handleRotateStart(startEvent: React.MouseEvent) {
    startEvent.preventDefault();
    startEvent.stopPropagation();
    selectElement(sectionId, element.id);

    const box = boxRef.current?.getBoundingClientRect();
    if (!box) return;
    const centerX = box.left + box.width / 2;
    const centerY = box.top + box.height / 2;

    setRotating(true);

    function handleMouseMove(moveEvent: MouseEvent) {
      const angle =
        (Math.atan2(moveEvent.clientY - centerY, moveEvent.clientX - centerX) * 180) / Math.PI + 90;
      setLiveRotate(Math.round(angle));
    }

    function handleMouseUp() {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      setRotating(false);
      setLiveRotate((current) => {
        updateElement(sectionId, element.id, { position: { rotate: current } });
        return current;
      });
    }

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
  }

  return (
    <Rnd
      size={liveSize}
      position={livePosition}
      style={{ zIndex: element.position.zIndex }}
      onDragStart={() => selectElement(sectionId, element.id)}
      onDrag={(_e, data) => {
        const { dx, dy, guides } = computeSnap(
          { x: data.x, y: data.y, width: liveSize.width, height: liveSize.height },
          siblingBoxes,
        );
        const snapped = { x: data.x + dx, y: data.y + dy };
        setLivePosition(snapped);
        onGuides(guides);
      }}
      onDragStop={(_e, data) => {
        onGuides([]);
        updateElement(sectionId, element.id, { position: { x: data.x, y: data.y } });
      }}
      onResizeStart={() => selectElement(sectionId, element.id)}
      onResize={(_e, _direction, ref, _delta, position) => {
        setLiveSize({ width: parseFloat(ref.style.width), height: parseFloat(ref.style.height) });
        setLivePosition(position);
      }}
      onResizeStop={(_e, _direction, ref, _delta, position) => {
        updateElement(sectionId, element.id, {
          position: {
            width: parseFloat(ref.style.width),
            height: parseFloat(ref.style.height),
            x: position.x,
            y: position.y,
          },
        });
      }}
      bounds="parent"
      enableResizing={{
        top: true,
        right: true,
        bottom: true,
        left: true,
        topRight: true,
        bottomRight: true,
        bottomLeft: true,
        topLeft: true,
      }}
    >
      <div
        ref={boxRef}
        onClick={(e) => {
          e.stopPropagation();
          selectElement(sectionId, element.id);
        }}
        style={{
          width: "100%",
          height: "100%",
          transform: liveRotate ? `rotate(${liveRotate}deg)` : undefined,
          outline: selected ? "2px solid #c94a5c" : rotating ? "1px dashed #c94a5c" : "none",
          outlineOffset: 2,
          cursor: "move",
          position: "relative",
        }}
      >
        <ElementContent element={element} data={getDemoBoundData()} editable />
        {selected && (
          <button
            type="button"
            onMouseDown={handleRotateStart}
            title="Döndür"
            className="absolute -top-7 left-1/2 flex h-5 w-5 -translate-x-1/2 cursor-grab items-center justify-center rounded-full border border-brand-500 bg-white text-brand-600 shadow"
          >
            <RotateCw size={12} />
          </button>
        )}
      </div>
    </Rnd>
  );
}

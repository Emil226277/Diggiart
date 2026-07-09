"use client";

import type { CSSProperties } from "react";
import type { BuilderThemeSchema, Section, SectionBackground, ThemeElement } from "@/lib/builder-schema";
import { getCanvasWidth, type DeviceView } from "@/lib/canvas";
import { getDemoBoundData, type BoundData } from "@/lib/demo-bound-data";
import { ElementContent } from "@/components/theme-elements";

export interface ElementStyleOverride {
  color?: string;
  fontFamily?: string;
}

export interface ThemeRendererProps {
  schema: BuilderThemeSchema;
  /** boundTo sahələrini doldurmaq üçün müştəri (və ya demo) məlumatı. */
  data?: BoundData;
  /** Müştərinin fərdiləşdirdiyi elementlər — { [elementId]: { color?, fontFamily? } }. */
  customStyles?: Record<string, ElementStyleOverride> | null;
  /** true olarsa elementlər klikləvə bilən olur (admin builder canvas'ı üçün). */
  editable?: boolean;
  device?: DeviceView;
  /** editable=true olarkən seçili elementi vurğulamaq üçün (seçim state'i builder'da saxlanılır). */
  selectedElementId?: string | null;
  onElementSelect?: (sectionId: string, elementId: string) => void;
  className?: string;
}

/**
 * Saf render funksiyası: schema + data alır, section/element'ləri
 * elements[].position dəyərlərinə görə mütləq mövqeləndirərək render edir.
 * Seçim/sürükləmə məntiqini daşımır — bunlar builder tərəfində saxlanılır.
 */
export function ThemeRenderer({
  schema,
  data,
  customStyles,
  editable = false,
  device = "desktop",
  selectedElementId = null,
  onElementSelect,
  className,
}: ThemeRendererProps) {
  const boundData = data ?? getDemoBoundData();
  const canvasWidth = getCanvasWidth(device);

  const visibleSections = schema.sections
    .filter((section) => !section.hidden)
    .sort((a, b) => a.order - b.order);

  return (
    <div className={className} style={{ width: canvasWidth, maxWidth: "100%" }}>
      {visibleSections.map((section) => (
        <SectionRenderer
          key={section.id}
          section={section}
          data={boundData}
          customStyles={customStyles}
          editable={editable}
          device={device}
          selectedElementId={selectedElementId}
          onElementSelect={onElementSelect}
        />
      ))}
    </div>
  );
}

/** Element.style'ı, varsa müştərinin customStyles override'ı ilə birləşdirir. */
function applyCustomStyle(
  element: ThemeElement,
  customStyles: Record<string, ElementStyleOverride> | null | undefined,
): ThemeElement {
  const override = customStyles?.[element.id];
  if (!override) return element;

  return {
    ...element,
    style: {
      ...element.style,
      ...(override.color ? { color: override.color, fill: override.color, iconColor: override.color } : {}),
      ...(override.fontFamily ? { fontFamily: override.fontFamily } : {}),
    },
  };
}

function getBackgroundStyle(background: SectionBackground): CSSProperties {
  if (background.type === "image") {
    return {
      backgroundImage: background.value ? `url(${background.value})` : undefined,
      backgroundSize: "cover",
      backgroundPosition: "center",
    };
  }
  if (background.type === "color") {
    return { backgroundColor: background.value || "#ffffff" };
  }
  return {};
}

function SectionRenderer({
  section,
  data,
  customStyles,
  editable,
  device,
  selectedElementId,
  onElementSelect,
}: {
  section: Section;
  data: BoundData;
  customStyles?: Record<string, ElementStyleOverride> | null;
  editable: boolean;
  device: DeviceView;
  selectedElementId: string | null;
  onElementSelect?: (sectionId: string, elementId: string) => void;
}) {
  const Tag = section.type === "footer" ? "footer" : "section";
  const isVideoBackground = section.background.type === "video" && section.background.value;

  return (
    <Tag
      data-section-id={section.id}
      style={{
        position: "relative",
        height: section.height || "100vh",
        overflow: "hidden",
        ...getBackgroundStyle(section.background),
      }}
    >
      {isVideoBackground && (
        <video
          src={section.background.value}
          autoPlay
          muted
          loop
          playsInline
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            zIndex: 0,
          }}
        />
      )}
      {section.elements
        .filter((element) => !(device === "mobile" && element.hideOnMobile))
        .map((rawElement) => {
          const element = applyCustomStyle(rawElement, customStyles);
          const { position } = element;
          const selected = editable && selectedElementId === element.id;

          return (
            <div
              key={element.id}
              data-element-id={element.id}
              onClick={
                editable
                  ? (event) => {
                      event.stopPropagation();
                      onElementSelect?.(section.id, element.id);
                    }
                  : undefined
              }
              style={{
                position: "absolute",
                left: position.x,
                top: position.y,
                width: position.width,
                height: position.height,
                transform: position.rotate ? `rotate(${position.rotate}deg)` : undefined,
                zIndex: position.zIndex,
                cursor: editable ? "pointer" : undefined,
                outline: selected ? "2px solid #c94a5c" : undefined,
                outlineOffset: selected ? 2 : undefined,
              }}
            >
              <ElementContent element={element} data={data} editable={editable} />
            </div>
          );
        })}
    </Tag>
  );
}

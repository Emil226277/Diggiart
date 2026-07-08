import type { ThemeElement } from "@/lib/builder-schema";

export function ShapeElementContent({ element }: { element: ThemeElement }) {
  const style = element.style;
  const shapeType = style.shapeType ?? "rectangle";

  if (shapeType === "line") {
    return (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
        }}
      >
        <div
          style={{
            width: "100%",
            height: Math.max(style.strokeWidth ?? 2, 1),
            backgroundColor: style.fill ?? style.strokeColor ?? "#2b2320",
            opacity: style.opacity,
          }}
        />
      </div>
    );
  }

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        backgroundColor: style.fill ?? "#c94a5c",
        border: style.strokeWidth ? `${style.strokeWidth}px solid ${style.strokeColor ?? "#2b2320"}` : undefined,
        borderRadius: shapeType === "circle" ? "9999px" : (style.borderRadius ?? 0),
        opacity: style.opacity,
      }}
    />
  );
}

import type { ThemeElement } from "@/lib/builder-schema";
import { resolveBoundValue, type BoundData } from "@/lib/demo-bound-data";

export function TextElementContent({ element, data }: { element: ThemeElement; data: BoundData }) {
  const value = resolveBoundValue(element.boundTo, element.content || "Metin", data);
  const style = element.style;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent:
          style.align === "left" ? "flex-start" : style.align === "right" ? "flex-end" : "center",
        fontFamily: style.fontFamily,
        fontSize: style.fontSize ?? 16,
        color: style.color ?? "#2b2320",
        fontWeight: style.fontWeight ?? 400,
        textAlign: style.align ?? "center",
        lineHeight: style.lineHeight ?? 1.3,
        letterSpacing: style.letterSpacing,
        whiteSpace: "pre-wrap",
        wordBreak: "break-word",
        overflow: "hidden",
      }}
    >
      {value}
    </div>
  );
}

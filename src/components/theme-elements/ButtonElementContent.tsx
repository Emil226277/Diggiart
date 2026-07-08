import type { ThemeElement } from "@/lib/builder-schema";
import { resolveBoundValue, type BoundData } from "@/lib/demo-bound-data";

export function ButtonElementContent({
  element,
  data,
  interactive,
}: {
  element: ThemeElement;
  data: BoundData;
  interactive: boolean;
}) {
  const label = resolveBoundValue(element.boundTo, element.content || "Buton", data);
  const style = element.style;

  const content = (
    <span
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: style.backgroundColor ?? "#c94a5c",
        color: style.textColor ?? "#ffffff",
        borderRadius: style.borderRadius ?? 999,
        fontFamily: style.fontFamily,
        fontSize: style.fontSize ?? 16,
        fontWeight: style.fontWeight ?? 500,
      }}
    >
      {label}
    </span>
  );

  if (interactive) {
    return (
      <a href={element.href || "#"} style={{ display: "block", width: "100%", height: "100%" }}>
        {content}
      </a>
    );
  }

  return content;
}

import type { ThemeElement } from "@/lib/builder-schema";
import type { BoundData } from "@/lib/demo-bound-data";

export function ImageElementContent({ element, data }: { element: ThemeElement; data: BoundData }) {
  const url = element.boundTo ? data[element.boundTo] : element.src;
  const style = element.style;

  if (!url) {
    return (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#f5c8ce",
          color: "#87293c",
          fontSize: 12,
          borderRadius: style.borderRadius,
        }}
      >
        Foto
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={url}
      alt=""
      draggable={false}
      style={{
        width: "100%",
        height: "100%",
        objectFit: style.objectFit ?? "cover",
        borderRadius: style.borderRadius,
        opacity: style.opacity,
      }}
    />
  );
}

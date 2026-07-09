import type { ThemeElement } from "@/lib/builder-schema";

export function VideoElementContent({ element }: { element: ThemeElement }) {
  const style = element.style;

  if (!element.src) {
    return (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#2b2320",
          color: "#faf6f0",
          fontSize: 12,
          borderRadius: style.borderRadius,
        }}
      >
        Video
      </div>
    );
  }

  return (
    <video
      src={element.src}
      autoPlay
      muted
      loop
      playsInline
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

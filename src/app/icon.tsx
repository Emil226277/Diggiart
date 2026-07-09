import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#211f33",
          borderRadius: 14,
          fontFamily: "Georgia, serif",
          fontStyle: "italic",
          fontSize: 42,
          color: "#f7eee6",
        }}
      >
        d.
      </div>
    ),
    { ...size },
  );
}

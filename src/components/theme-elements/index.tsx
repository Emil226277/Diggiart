import type { ThemeElement } from "@/lib/builder-schema";
import type { BoundData } from "@/lib/demo-bound-data";
import { TextElementContent } from "./TextElementContent";
import { ImageElementContent } from "./ImageElementContent";
import { IconElementContent } from "./IconElementContent";
import { ShapeElementContent } from "./ShapeElementContent";
import { VideoElementContent } from "./VideoElementContent";
import { ButtonElementContent } from "./ButtonElementContent";
import { SpacerElementContent } from "./SpacerElementContent";

export function ElementContent({
  element,
  data,
  editable,
}: {
  element: ThemeElement;
  data: BoundData;
  editable: boolean;
}) {
  switch (element.type) {
    case "text":
      return <TextElementContent element={element} data={data} />;
    case "image":
      return <ImageElementContent element={element} data={data} />;
    case "icon":
      return <IconElementContent element={element} />;
    case "shape":
      return <ShapeElementContent element={element} />;
    case "video":
      return <VideoElementContent element={element} />;
    case "button":
      return <ButtonElementContent element={element} data={data} interactive={!editable} />;
    case "spacer":
      return <SpacerElementContent editable={editable} />;
    default:
      return null;
  }
}

export * from "./TextElementContent";
export * from "./ImageElementContent";
export * from "./IconElementContent";
export * from "./ShapeElementContent";
export * from "./VideoElementContent";
export * from "./ButtonElementContent";
export * from "./SpacerElementContent";

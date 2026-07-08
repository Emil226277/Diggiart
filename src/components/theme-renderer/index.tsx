import type { ThemeSchema } from "@/types/theme";
import type { InvitationRenderData } from "./types";
import { HeroBlock } from "./blocks/HeroBlock";
import { CountdownBlock } from "./blocks/CountdownBlock";
import { StoryBlock } from "./blocks/StoryBlock";
import { TimelineBlock } from "./blocks/TimelineBlock";
import { MenuBlock } from "./blocks/MenuBlock";
import { GalleryBlock } from "./blocks/GalleryBlock";
import { RsvpFormBlock } from "./blocks/RsvpFormBlock";
import { FooterBlock } from "./blocks/FooterBlock";

export type { InvitationRenderData } from "./types";

export function ThemeRenderer({
  schema,
  invitation,
}: {
  schema: ThemeSchema;
  invitation: InvitationRenderData;
}) {
  const primaryColor = invitation.customStyles?.primaryColor ?? schema.palette?.primary ?? "#c94a5c";
  const backgroundColor = schema.palette?.background ?? "#faf6f0";
  const textColor = schema.palette?.text ?? "#2b2320";
  const bodyFont = invitation.customStyles?.font ?? schema.fonts?.body ?? "Inter";
  const headingFont = schema.fonts?.heading ?? "Cormorant Garamond";

  return (
    <div
      style={
        {
          backgroundColor,
          color: textColor,
          fontFamily: bodyFont,
          "--theme-primary": primaryColor,
          "--theme-heading-font": headingFont,
        } as React.CSSProperties
      }
      className="theme-renderer-root min-h-screen"
    >
      <style>{`
        .theme-renderer-root h1,
        .theme-renderer-root h2,
        .theme-renderer-root h3 {
          font-family: var(--theme-heading-font);
        }
        .theme-renderer-root {
          --tw-text-opacity: 1;
        }
      `}</style>
      {schema.blocks
        .filter((block) => block.visible !== false)
        .map((block) => {
          switch (block.type) {
            case "hero":
              return <HeroBlock key={block.id} block={block} invitation={invitation} />;
            case "countdown":
              return <CountdownBlock key={block.id} block={block} invitation={invitation} />;
            case "story":
              return <StoryBlock key={block.id} block={block} invitation={invitation} />;
            case "timeline":
              return <TimelineBlock key={block.id} block={block} invitation={invitation} />;
            case "menu":
              return <MenuBlock key={block.id} block={block} invitation={invitation} />;
            case "gallery":
              return <GalleryBlock key={block.id} block={block} invitation={invitation} />;
            case "rsvpForm":
              return <RsvpFormBlock key={block.id} block={block} invitation={invitation} />;
            case "footer":
              return <FooterBlock key={block.id} block={block} invitation={invitation} />;
            default:
              return null;
          }
        })}
    </div>
  );
}

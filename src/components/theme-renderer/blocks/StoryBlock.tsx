import type { StoryBlockProps } from "@/types/theme";
import type { InvitationRenderData } from "../types";

export function StoryBlock({
  block,
  invitation,
}: {
  block: StoryBlockProps;
  invitation: InvitationRenderData;
}) {
  if (!invitation.storyText) return null;

  return (
    <section className="mx-auto max-w-2xl px-6 py-16 text-center">
      {block.props?.title && <h2 className="mb-6 font-serif text-3xl">{block.props.title}</h2>}
      <p className="whitespace-pre-line leading-relaxed opacity-90">{invitation.storyText}</p>
    </section>
  );
}

import type { TimelineBlockProps } from "@/types/theme";
import type { InvitationRenderData } from "../types";

export function TimelineBlock({
  block,
  invitation,
}: {
  block: TimelineBlockProps;
  invitation: InvitationRenderData;
}) {
  if (invitation.timelineItems.length === 0) return null;

  return (
    <section className="mx-auto max-w-xl px-6 py-16">
      {block.props?.title && (
        <h2 className="mb-10 text-center font-serif text-3xl">{block.props.title}</h2>
      )}
      <ol className="space-y-8 border-l border-current/20 pl-6">
        {invitation.timelineItems.map((item) => (
          <li key={item.id} className="relative">
            <span className="absolute -left-[29px] top-1 h-3 w-3 rounded-full bg-current" />
            <p className="text-sm uppercase tracking-wide opacity-70">{item.time}</p>
            <h3 className="font-serif text-xl">{item.title}</h3>
            {item.description && <p className="mt-1 text-sm opacity-80">{item.description}</p>}
          </li>
        ))}
      </ol>
    </section>
  );
}

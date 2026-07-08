import type { FooterBlockProps } from "@/types/theme";
import type { InvitationRenderData } from "../types";

export function FooterBlock({
  block,
  invitation,
}: {
  block: FooterBlockProps;
  invitation: InvitationRenderData;
}) {
  return (
    <footer className="px-6 py-12 text-center">
      <p className="font-serif text-xl">
        {invitation.brideName} &amp; {invitation.groomName}
      </p>
      {block.props?.note && <p className="mt-2 text-sm opacity-70">{block.props.note}</p>}
    </footer>
  );
}

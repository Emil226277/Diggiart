import type { GalleryBlockProps } from "@/types/theme";
import type { InvitationRenderData } from "../types";

export function GalleryBlock({
  block,
  invitation,
}: {
  block: GalleryBlockProps;
  invitation: InvitationRenderData;
}) {
  if (invitation.photos.length === 0) return null;

  return (
    <section className="px-6 py-16">
      {block.props?.title && (
        <h2 className="mb-10 text-center font-serif text-3xl">{block.props.title}</h2>
      )}
      <div className="mx-auto grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-3">
        {invitation.photos.map((photo) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={photo.id}
            src={photo.url}
            alt=""
            className="aspect-square w-full rounded-lg object-cover"
          />
        ))}
      </div>
    </section>
  );
}

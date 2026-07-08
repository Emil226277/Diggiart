import type { HeroBlockProps } from "@/types/theme";
import type { InvitationRenderData } from "../types";

function formatDate(date: string | Date, language: "tr" | "en") {
  const d = new Date(date);
  return new Intl.DateTimeFormat(language === "tr" ? "tr-TR" : "en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(d);
}

export function HeroBlock({
  block,
  invitation,
}: {
  block: HeroBlockProps;
  invitation: InvitationRenderData;
}) {
  const backgroundPhoto =
    block.props?.backgroundPhotoIndex !== undefined
      ? invitation.photos[block.props.backgroundPhotoIndex]
      : invitation.photos[0];

  return (
    <section className="relative flex min-h-[70vh] flex-col items-center justify-center overflow-hidden px-6 py-24 text-center">
      {backgroundPhoto && (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={backgroundPhoto.url}
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/20 to-black/40" />
        </>
      )}
      <div className="relative">
        {block.props?.subtitle && (
          <p className="mb-4 text-sm uppercase tracking-[0.3em]">{block.props.subtitle}</p>
        )}
        <h1 className="font-serif text-4xl sm:text-6xl">
          {invitation.brideName}
          <span className="mx-3 italic">&amp;</span>
          {invitation.groomName}
        </h1>
        <p className="mt-6 text-lg">{formatDate(invitation.weddingDate, invitation.language)}</p>
        {invitation.venueName && <p className="mt-1 text-base opacity-80">{invitation.venueName}</p>}
      </div>
    </section>
  );
}

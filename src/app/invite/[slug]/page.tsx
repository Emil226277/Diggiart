import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { getPublicUrl } from "@/lib/r2";
import { ScaledCanvas } from "@/components/ScaledCanvas";
import { parseBuilderThemeSchema, type CountdownVariant, type TimelineVariant } from "@/lib/builder-schema";
import { mapInvitationToBoundData } from "@/lib/invitation-data";
import { CountdownWidget } from "@/components/invite/CountdownWidget";
import { TimelineWidget } from "@/components/invite/TimelineWidget";
import { MenuWidget } from "@/components/invite/MenuWidget";
import { MapEmbed } from "@/components/invite/MapEmbed";
import { AddToCalendarButton } from "@/components/invite/AddToCalendarButton";
import { GiftCard } from "@/components/invite/GiftCard";
import { RsvpForm } from "@/components/invite/RsvpForm";
import { MusicPlayer } from "@/components/invite/MusicPlayer";
import { PhotoGalleryWidget } from "@/components/invite/PhotoGalleryWidget";

export const dynamic = "force-dynamic";

async function getInvitation(slug: string) {
  const invitation = await prisma.invitation.findUnique({
    where: { slug },
    include: {
      theme: true,
      timelineItems: { orderBy: { sortOrder: "asc" } },
      menuItems: { orderBy: { sortOrder: "asc" } },
      photos: { orderBy: { sortOrder: "asc" } },
    },
  });

  if (!invitation || invitation.status !== "published") {
    return null;
  }

  return invitation;
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const invitation = await getInvitation(params.slug);
  if (!invitation) return {};

  return {
    title: `${invitation.brideName} & ${invitation.groomName} — Toy Dəvətnaməsi`,
    description: invitation.storyText ?? undefined,
  };
}

export default async function InvitePage({ params }: { params: { slug: string } }) {
  const invitation = await getInvitation(params.slug);
  if (!invitation) notFound();

  const schema = parseBuilderThemeSchema(invitation.theme.publishedSchema);
  const photos = invitation.photos.map((p) => ({ url: getPublicUrl(p.storageKey) }));

  const boundData = mapInvitationToBoundData({
    brideName: invitation.brideName,
    groomName: invitation.groomName,
    weddingDate: invitation.weddingDate,
    venueName: invitation.venueName,
    venueAddress: invitation.venueAddress,
    storyText: invitation.storyText,
    language: invitation.language,
    photos,
  });

  const customStyles = (invitation.customStyles ?? {}) as Record<
    string,
    { color?: string; fontFamily?: string }
  >;

  const countdownVariant = (schema.sections.find((s) => s.type === "countdown" && !s.hidden)
    ?.variant ?? "cards") as CountdownVariant;
  const timelineVariant = (schema.sections.find((s) => s.type === "timeline" && !s.hidden)
    ?.variant ?? "line") as TimelineVariant;

  return (
    <>
      <ScaledCanvas schema={schema} data={boundData} customStyles={customStyles} editable={false} />

      <CountdownWidget weddingDate={invitation.weddingDate} variant={countdownVariant} />

      <div className="bg-cream px-6 pb-12 text-center">
        <AddToCalendarButton
          title={`${invitation.brideName} & ${invitation.groomName} — Toy`}
          description={invitation.storyText ?? undefined}
          location={invitation.venueAddress ?? undefined}
          startDate={invitation.weddingDate}
        />
      </div>

      {invitation.timelineEnabled && (
        <TimelineWidget items={invitation.timelineItems} variant={timelineVariant} />
      )}
      {invitation.menuEnabled && <MenuWidget items={invitation.menuItems} />}

      {invitation.mapEnabled && invitation.venueAddress && (
        <MapEmbed venueName={invitation.venueName} venueAddress={invitation.venueAddress} />
      )}

      <PhotoGalleryWidget
        photos={invitation.photos.map((p) => ({ id: p.id, url: getPublicUrl(p.storageKey) }))}
        layout={invitation.galleryLayout}
      />

      {invitation.giftEnabled && invitation.giftIban && (
        <GiftCard iban={invitation.giftIban} accountHolder={invitation.giftAccountHolder} />
      )}

      <RsvpForm slug={invitation.slug} />

      {invitation.musicUrl && <MusicPlayer url={invitation.musicUrl} />}
    </>
  );
}

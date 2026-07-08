import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { getPublicUrl } from "@/lib/r2";
import { ThemeRenderer } from "@/components/theme-renderer";
import type { ThemeSchema } from "@/types/theme";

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
    title: `${invitation.brideName} & ${invitation.groomName} — Düğün Davetiyesi`,
    description: invitation.storyText ?? undefined,
  };
}

export default async function InvitePage({ params }: { params: { slug: string } }) {
  const invitation = await getInvitation(params.slug);
  if (!invitation) notFound();

  const schema = invitation.theme.publishedSchema as ThemeSchema | null;
  if (!schema) notFound();

  return (
    <ThemeRenderer
      schema={schema}
      invitation={{
        brideName: invitation.brideName,
        groomName: invitation.groomName,
        weddingDate: invitation.weddingDate,
        venueName: invitation.venueName,
        venueAddress: invitation.venueAddress,
        storyText: invitation.storyText,
        language: invitation.language,
        customStyles: invitation.customStyles as { primaryColor?: string; font?: string } | null,
        timelineItems: invitation.timelineItems,
        menuItems: invitation.menuItems,
        photos: invitation.photos.map((p) => ({ id: p.id, url: getPublicUrl(p.storageKey) })),
        slug: invitation.slug,
      }}
    />
  );
}

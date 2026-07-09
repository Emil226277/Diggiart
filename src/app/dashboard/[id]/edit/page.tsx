import { notFound } from "next/navigation";
import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getPublicUrl } from "@/lib/r2";
import { parseBuilderThemeSchema } from "@/lib/builder-schema";
import { EditInvitationForm } from "@/components/dashboard/EditInvitationForm";

export const dynamic = "force-dynamic";

export default async function EditInvitationPage({ params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return null;

  const invitation = await prisma.invitation.findUnique({
    where: { id: params.id },
    include: {
      theme: true,
      timelineItems: { orderBy: { sortOrder: "asc" } },
      menuItems: { orderBy: { sortOrder: "asc" } },
      photos: { orderBy: { sortOrder: "asc" } },
    },
  });

  if (!invitation || invitation.userId !== session.user.id) {
    notFound();
  }

  return (
    <main className="mx-auto min-h-screen max-w-3xl px-6 py-12">
      <Link href={`/dashboard/${invitation.id}`} className="text-sm text-ink/50 hover:text-ink">
        ← Geri
      </Link>
      <h1 className="mb-8 mt-4 font-serif text-3xl text-ink">Dəvətnaməni Redaktə Et</h1>

      <EditInvitationForm
        invitation={{
          id: invitation.id,
          brideName: invitation.brideName,
          groomName: invitation.groomName,
          weddingDate: invitation.weddingDate.toISOString().slice(0, 16),
          venueName: invitation.venueName ?? "",
          venueAddress: invitation.venueAddress ?? "",
          storyText: invitation.storyText ?? "",
          language: invitation.language,
          musicUrl: invitation.musicUrl ?? "",
          giftEnabled: invitation.giftEnabled,
          giftIban: invitation.giftIban ?? "",
          giftAccountHolder: invitation.giftAccountHolder ?? "",
          customStyles: (invitation.customStyles ?? {}) as Record<
            string,
            { color?: string; fontFamily?: string }
          >,
          timelineItems: invitation.timelineItems.map((t) => ({
            time: t.time,
            title: t.title,
            description: t.description ?? "",
          })),
          menuItems: invitation.menuItems.map((m) => ({ category: m.category, name: m.name })),
          photos: invitation.photos.map((p) => ({ id: p.id, url: getPublicUrl(p.storageKey) })),
        }}
        themeSchema={parseBuilderThemeSchema(invitation.theme.publishedSchema)}
      />
    </main>
  );
}

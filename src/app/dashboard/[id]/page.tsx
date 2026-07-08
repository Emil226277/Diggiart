import { notFound } from "next/navigation";
import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { RsvpTable } from "@/components/dashboard/RsvpTable";
import { CopyLinkButton } from "@/components/dashboard/CopyLinkButton";

export const dynamic = "force-dynamic";

export default async function InvitationDashboardPage({ params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return null;

  const invitation = await prisma.invitation.findUnique({
    where: { id: params.id },
    include: { rsvps: { orderBy: { createdAt: "desc" } } },
  });

  if (!invitation || invitation.userId !== session.user.id) {
    notFound();
  }

  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
  const inviteUrl = `${appUrl}/invite/${invitation.slug}`;

  const totalGuests = invitation.rsvps
    .filter((r) => r.attending)
    .reduce((sum, r) => sum + r.guestCount, 0);

  return (
    <main className="mx-auto min-h-screen max-w-4xl px-6 py-12">
      <Link href="/dashboard" className="text-sm text-ink/50 hover:text-ink">
        ← Davetiyelerim
      </Link>

      <div className="mt-4 mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-serif text-3xl text-ink">
            {invitation.brideName} &amp; {invitation.groomName}
          </h1>
          <p className="mt-1 text-sm text-ink/50">
            {invitation.rsvps.length} yanıt · {totalGuests} katılımcı
          </p>
        </div>
        <CopyLinkButton url={inviteUrl} />
      </div>

      <RsvpTable rsvps={invitation.rsvps} coupleNames={`${invitation.brideName}-${invitation.groomName}`} />
    </main>
  );
}

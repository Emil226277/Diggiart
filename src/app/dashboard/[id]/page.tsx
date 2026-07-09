import { notFound } from "next/navigation";
import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { RsvpTable } from "@/components/dashboard/RsvpTable";
import { CopyLinkButton } from "@/components/dashboard/CopyLinkButton";
import { QrCodeCard } from "@/components/dashboard/QrCodeCard";

export const dynamic = "force-dynamic";

const STATUS_LABELS: Record<string, string> = {
  draft: "Qaralama",
  published: "Dərc olunub",
};

export default async function InvitationDashboardPage({ params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return null;

  const invitation = await prisma.invitation.findUnique({
    where: { id: params.id },
    include: {
      rsvps: { orderBy: { createdAt: "desc" } },
      theme: { select: { name: true } },
    },
  });

  if (!invitation || invitation.userId !== session.user.id) {
    notFound();
  }

  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
  const inviteUrl = `${appUrl}/invite/${invitation.slug}`;

  const attending = invitation.rsvps.filter((r) => r.attending);
  const notAttending = invitation.rsvps.filter((r) => !r.attending);
  const totalGuests = attending.reduce((sum, r) => sum + r.guestCount, 0);

  const stats = [
    { label: "Cəmi cavab", value: invitation.rsvps.length },
    { label: "İştirak edəcək", value: `${attending.length} (${totalGuests} qonaq)` },
    { label: "İştirak etməyəcək", value: notAttending.length },
  ];

  return (
    <main className="mx-auto min-h-screen max-w-5xl px-6 py-12">
      <Link href="/dashboard" className="text-sm text-ink/50 hover:text-ink">
        ← Dəvətnamələrim
      </Link>

      <div className="mt-4 mb-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="font-serif text-3xl text-ink">
              {invitation.brideName} &amp; {invitation.groomName}
            </h1>
            <span
              className={`rounded-full px-3 py-1 text-xs font-medium ${
                invitation.status === "published"
                  ? "bg-green-100 text-green-700"
                  : "bg-ink/10 text-ink/60"
              }`}
            >
              {STATUS_LABELS[invitation.status] ?? invitation.status}
            </span>
          </div>
          <p className="mt-1 text-sm text-ink/50">
            {invitation.theme.name} ·{" "}
            {new Intl.DateTimeFormat("az-AZ", { day: "numeric", month: "long", year: "numeric" }).format(
              invitation.weddingDate,
            )}
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <CopyLinkButton url={inviteUrl} />
            <Link
              href={`/dashboard/${invitation.id}/edit`}
              className="rounded-full border border-ink/15 px-5 py-2.5 text-sm font-medium hover:bg-ink/5"
            >
              Redaktə Et
            </Link>
            {invitation.status === "published" && (
              <a
                href={`/invite/${invitation.slug}`}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-ink/15 px-5 py-2.5 text-sm font-medium hover:bg-ink/5"
              >
                Dəvətnaməyə Bax ↗
              </a>
            )}
          </div>
        </div>

        <QrCodeCard url={inviteUrl} />
      </div>

      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-2xl border border-ink/10 bg-white p-5">
            <p className="text-xs uppercase tracking-wide text-ink/40">{stat.label}</p>
            <p className="mt-1 font-serif text-2xl text-ink">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-ink/10 bg-white p-6">
        <h2 className="mb-4 font-serif text-xl text-ink">RSVP Cavabları</h2>
        <RsvpTable rsvps={invitation.rsvps} coupleNames={`${invitation.brideName}-${invitation.groomName}`} />
      </div>
    </main>
  );
}

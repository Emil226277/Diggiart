import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

const statusLabel: Record<string, string> = {
  draft: "Qaralama",
  published: "Dərc olunub",
};

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return null;

  const invitations = await prisma.invitation.findMany({
    where: { userId: session.user.id },
    include: {
      theme: { select: { name: true } },
      _count: { select: { rsvps: true } },
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <main className="mx-auto min-h-screen max-w-4xl px-6 py-12">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="font-serif text-3xl text-ink">Dəvətnamələrim</h1>
        <Link
          href="/onboarding"
          className="rounded-full bg-blush-400 px-5 py-2.5 text-sm font-medium text-brand-900 hover:bg-blush-300"
        >
          + Yeni Dəvətnamə
        </Link>
      </div>

      {invitations.length === 0 ? (
        <p className="text-ink/60">Hələ bir dəvətnamə yaratmamısınız.</p>
      ) : (
        <div className="space-y-4">
          {invitations.map((inv) => (
            <div
              key={inv.id}
              className="flex flex-col justify-between gap-4 rounded-xl border border-ink/10 bg-white p-5 sm:flex-row sm:items-center"
            >
              <div>
                <p className="font-serif text-lg text-ink">
                  {inv.brideName || "?"} &amp; {inv.groomName || "?"}
                </p>
                <p className="text-sm text-ink/50">
                  {inv.theme.name} ·{" "}
                  <span
                    className={
                      inv.status === "published" ? "text-green-600" : "text-amber-600"
                    }
                  >
                    {statusLabel[inv.status]}
                  </span>{" "}
                  · {inv._count.rsvps} RSVP
                </p>
              </div>
              <div className="flex gap-3">
                <Link
                  href={`/invite/${inv.slug}`}
                  target="_blank"
                  className="rounded-full border border-ink/15 px-4 py-2 text-sm hover:bg-ink/5"
                >
                  Bax
                </Link>
                <Link
                  href={`/dashboard/${inv.id}`}
                  className="rounded-full bg-brand-700 px-4 py-2 text-sm text-white hover:bg-brand-800"
                >
                  İdarə Et
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}

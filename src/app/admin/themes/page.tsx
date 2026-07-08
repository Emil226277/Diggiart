import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { AdminThemeList } from "@/components/admin/AdminThemeList";

export const dynamic = "force-dynamic";

export default async function AdminThemesPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.isAdmin) {
    redirect("/");
  }

  const themes = await prisma.theme.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <main className="mx-auto min-h-screen max-w-4xl px-6 py-12">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="font-serif text-3xl text-ink">Temalar</h1>
          <p className="mt-1 text-sm text-ink/50">
            Detaylı tema oluşturucu (blok editörü) ayrı bir aşamada eklenecek. Şimdilik temaları
            oluşturup durumlarını yönetebilirsiniz.
          </p>
        </div>
      </div>

      <AdminThemeList
        initialThemes={themes.map((t) => ({
          id: t.id,
          name: t.name,
          slug: t.slug,
          status: t.status,
          thumbnailUrl: t.thumbnailUrl,
        }))}
      />
    </main>
  );
}

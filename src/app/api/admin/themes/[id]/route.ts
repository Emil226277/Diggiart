import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireAdminSession } from "@/lib/admin-auth";

const updateSchema = z.object({
  status: z.enum(["draft", "published", "archived"]).optional(),
  name: z.string().min(1).optional(),
});

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  const session = await requireAdminSession();
  if (!session) return NextResponse.json({ error: "Yetkisiz erişim" }, { status: 403 });

  const body = await request.json();
  const parsed = updateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Geçersiz istek" }, { status: 400 });
  }

  const theme = await prisma.theme.findUnique({ where: { id: params.id } });
  if (!theme) return NextResponse.json({ error: "Bulunamadı" }, { status: 404 });

  const updated = await prisma.theme.update({
    where: { id: params.id },
    data: {
      name: parsed.data.name,
      status: parsed.data.status,
      // Yayınlarken mevcut şemayı publishedSchema olarak dondur.
      publishedSchema: parsed.data.status === "published" ? theme.schema ?? undefined : undefined,
    },
  });

  return NextResponse.json(updated);
}

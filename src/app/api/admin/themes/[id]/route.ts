import { NextResponse } from "next/server";
import { z } from "zod";
import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { requireAdminSession } from "@/lib/admin-auth";
import { builderThemeSchema } from "@/lib/builder-schema";

const updateSchema = z.object({
  status: z.enum(["draft", "published", "archived"]).optional(),
  name: z.string().min(1).optional(),
  schema: builderThemeSchema.optional(),
});

export async function GET(_request: Request, { params }: { params: { id: string } }) {
  const session = await requireAdminSession();
  if (!session) return NextResponse.json({ error: "Yetkisiz erişim" }, { status: 403 });

  const theme = await prisma.theme.findUnique({ where: { id: params.id } });
  if (!theme) return NextResponse.json({ error: "Bulunamadı" }, { status: 404 });

  return NextResponse.json(theme);
}

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  const session = await requireAdminSession();
  if (!session) return NextResponse.json({ error: "Yetkisiz erişim" }, { status: 403 });

  const body = await request.json();
  const parsed = updateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Geçersiz istek", issues: parsed.error.issues }, { status: 400 });
  }

  const theme = await prisma.theme.findUnique({ where: { id: params.id } });
  if (!theme) return NextResponse.json({ error: "Bulunamadı" }, { status: 404 });

  const updated = await prisma.theme.update({
    where: { id: params.id },
    data: {
      name: parsed.data.name,
      status: parsed.data.status,
      schema: parsed.data.schema
        ? (parsed.data.schema as unknown as Prisma.InputJsonValue)
        : undefined,
      // Yayınlarken mevcut (veya bu istekle gelen) şemayı publishedSchema olarak dondur.
      publishedSchema:
        parsed.data.status === "published"
          ? ((parsed.data.schema ?? theme.schema) as unknown as Prisma.InputJsonValue)
          : undefined,
    },
  });

  return NextResponse.json(updated);
}

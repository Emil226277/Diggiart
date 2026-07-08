import { NextResponse } from "next/server";
import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { requireAdminSession } from "@/lib/admin-auth";
import { parseBuilderThemeSchema } from "@/lib/builder-schema";

export async function POST(_request: Request, { params }: { params: { id: string } }) {
  const session = await requireAdminSession();
  if (!session) return NextResponse.json({ error: "Yetkisiz erişim" }, { status: 403 });

  const theme = await prisma.theme.findUnique({ where: { id: params.id } });
  if (!theme) return NextResponse.json({ error: "Bulunamadı" }, { status: 404 });

  // Kaydedilmiş schema'yı doğrulayıp aynen publishedSchema'ya dondur.
  const validated = parseBuilderThemeSchema(theme.schema);

  const updated = await prisma.theme.update({
    where: { id: params.id },
    data: {
      status: "published",
      publishedSchema: validated as unknown as Prisma.InputJsonValue,
    },
  });

  return NextResponse.json(updated);
}

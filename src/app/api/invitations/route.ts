import { NextResponse } from "next/server";
import { z } from "zod";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { generateDraftSlug } from "@/lib/slug";

const createSchema = z.object({
  themeId: z.string().min(1),
});

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Yetkisiz erişim" }, { status: 401 });
  }

  const body = await request.json();
  const parsed = createSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Geçersiz istek" }, { status: 400 });
  }

  const theme = await prisma.theme.findUnique({ where: { id: parsed.data.themeId } });
  if (!theme || theme.status !== "published") {
    return NextResponse.json({ error: "Tema bulunamadı" }, { status: 404 });
  }

  const invitation = await prisma.invitation.create({
    data: {
      userId: session.user.id,
      themeId: theme.id,
      slug: generateDraftSlug(),
      brideName: "",
      groomName: "",
      weddingDate: new Date(),
    },
  });

  return NextResponse.json(invitation, { status: 201 });
}

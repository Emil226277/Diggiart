import { NextResponse } from "next/server";
import { z } from "zod";
import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { requireAdminSession } from "@/lib/admin-auth";
import { createSectionFromType, type BuilderThemeSchema } from "@/lib/builder-schema";

const createSchema = z.object({
  name: z.string().min(1),
});

function slugify(name: string) {
  return (
    name
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "") + `-${Math.random().toString(36).slice(2, 6)}`
  );
}

export async function GET() {
  const session = await requireAdminSession();
  if (!session) return NextResponse.json({ error: "İcazəsiz giriş" }, { status: 403 });

  const themes = await prisma.theme.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json(themes);
}

export async function POST(request: Request) {
  const session = await requireAdminSession();
  if (!session) return NextResponse.json({ error: "İcazəsiz giriş" }, { status: 403 });

  const body = await request.json();
  const parsed = createSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Yanlış sorğu" }, { status: 400 });
  }

  const starterSchema: BuilderThemeSchema = {
    version: 1,
    sections: [createSectionFromType("hero", 0)],
  };

  try {
    const theme = await prisma.theme.create({
      data: {
        name: parsed.data.name,
        slug: slugify(parsed.data.name),
        status: "draft",
        schema: starterSchema as unknown as Prisma.InputJsonValue,
      },
    });

    return NextResponse.json(theme, { status: 201 });
  } catch (error) {
    console.error("Tema yaradıla bilmədi:", error);
    return NextResponse.json({ error: "Tema yaradıla bilmədi. Yenidən cəhd edin." }, { status: 500 });
  }
}

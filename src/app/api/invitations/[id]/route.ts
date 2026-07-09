import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireOwnedInvitation } from "@/lib/invitation-auth";
import { getPublicUrl } from "@/lib/r2";

const customStylesSchema = z.record(
  z.object({
    color: z.string().optional(),
    fontFamily: z.string().optional(),
  }),
);

const updateSchema = z.object({
  brideName: z.string().min(1).optional(),
  groomName: z.string().min(1).optional(),
  weddingDate: z.coerce.date().optional(),
  venueName: z.string().optional().nullable(),
  venueAddress: z.string().optional().nullable(),
  storyText: z.string().optional().nullable(),
  language: z.enum(["az", "en"]).optional(),
  customStyles: customStylesSchema.optional(),
  musicUrl: z.string().optional().nullable(),
  giftEnabled: z.boolean().optional(),
  giftIban: z.string().optional().nullable(),
  giftAccountHolder: z.string().optional().nullable(),
  timelineItems: z
    .array(
      z.object({
        time: z.string().min(1),
        title: z.string().min(1),
        description: z.string().optional().nullable(),
      }),
    )
    .optional(),
  menuItems: z
    .array(
      z.object({
        category: z.string().min(1),
        name: z.string().min(1),
      }),
    )
    .optional(),
  timelineEnabled: z.boolean().optional(),
  menuEnabled: z.boolean().optional(),
  mapEnabled: z.boolean().optional(),
  galleryLayout: z.enum(["grid", "slider", "polaroid"]).optional(),
});

export async function GET(_request: Request, { params }: { params: { id: string } }) {
  const { invitation } = await requireOwnedInvitation(params.id);
  if (!invitation) {
    return NextResponse.json({ error: "Tapılmadı" }, { status: 404 });
  }

  const full = await prisma.invitation.findUnique({
    where: { id: invitation.id },
    include: {
      theme: true,
      timelineItems: { orderBy: { sortOrder: "asc" } },
      menuItems: { orderBy: { sortOrder: "asc" } },
      photos: { orderBy: { sortOrder: "asc" } },
    },
  });

  if (!full) {
    return NextResponse.json({ error: "Tapılmadı" }, { status: 404 });
  }

  return NextResponse.json({
    ...full,
    photos: full.photos.map((p) => ({ ...p, url: getPublicUrl(p.storageKey) })),
  });
}

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  const { invitation } = await requireOwnedInvitation(params.id);
  if (!invitation) {
    return NextResponse.json({ error: "Tapılmadı" }, { status: 404 });
  }

  const body = await request.json();
  const parsed = updateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Yanlış sorğu" }, { status: 400 });
  }

  const { timelineItems, menuItems, ...scalarFields } = parsed.data;

  const updated = await prisma.$transaction(async (tx) => {
    const result = await tx.invitation.update({
      where: { id: invitation.id },
      data: scalarFields,
    });

    if (timelineItems) {
      await tx.timelineItem.deleteMany({ where: { invitationId: invitation.id } });
      if (timelineItems.length > 0) {
        await tx.timelineItem.createMany({
          data: timelineItems.map((item, index) => ({
            invitationId: invitation.id,
            time: item.time,
            title: item.title,
            description: item.description ?? null,
            sortOrder: index,
          })),
        });
      }
    }

    if (menuItems) {
      await tx.menuItem.deleteMany({ where: { invitationId: invitation.id } });
      if (menuItems.length > 0) {
        await tx.menuItem.createMany({
          data: menuItems.map((item, index) => ({
            invitationId: invitation.id,
            category: item.category,
            name: item.name,
            sortOrder: index,
          })),
        });
      }
    }

    return result;
  });

  return NextResponse.json(updated);
}

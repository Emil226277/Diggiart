import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireOwnedInvitation } from "@/lib/invitation-auth";
import { getPublicUrl } from "@/lib/r2";

const addPhotoSchema = z.object({
  storageKey: z.string().min(1),
});

export async function POST(request: Request, { params }: { params: { id: string } }) {
  const { invitation } = await requireOwnedInvitation(params.id);
  if (!invitation) {
    return NextResponse.json({ error: "Bulunamadı" }, { status: 404 });
  }

  const body = await request.json();
  const parsed = addPhotoSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Geçersiz istek" }, { status: 400 });
  }

  const count = await prisma.photo.count({ where: { invitationId: invitation.id } });

  const photo = await prisma.photo.create({
    data: {
      invitationId: invitation.id,
      storageKey: parsed.data.storageKey,
      sortOrder: count,
    },
  });

  return NextResponse.json({ ...photo, url: getPublicUrl(photo.storageKey) }, { status: 201 });
}

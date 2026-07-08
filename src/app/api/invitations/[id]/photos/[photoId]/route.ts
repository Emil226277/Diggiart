import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireOwnedInvitation } from "@/lib/invitation-auth";

export async function DELETE(
  _request: Request,
  { params }: { params: { id: string; photoId: string } },
) {
  const { invitation } = await requireOwnedInvitation(params.id);
  if (!invitation) {
    return NextResponse.json({ error: "Bulunamadı" }, { status: 404 });
  }

  await prisma.photo.deleteMany({
    where: { id: params.photoId, invitationId: invitation.id },
  });

  return NextResponse.json({ ok: true });
}

import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const rsvpSchema = z.object({
  guestName: z.string().min(1),
  phone: z.string().optional(),
  attending: z.boolean(),
  guestCount: z.number().int().min(1).max(20).default(1),
  note: z.string().optional(),
});

// Next.js, aynı path seviyesindeki dinamik segmentlerin aynı parametre adını
// kullanmasını zorunlu kılıyor (bu klasör [id]/route.ts ile paylaşılıyor),
// bu yüzden segment adı "id" ama burada gerçek Invitation.slug değeri gelir
// (POST /api/invitations/<slug>/rsvp — herkese açık, kimlik doğrulama yok).
export async function POST(request: Request, { params }: { params: { id: string } }) {
  const body = await request.json();
  const parsed = rsvpSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Geçersiz istek" }, { status: 400 });
  }

  const invitation = await prisma.invitation.findUnique({ where: { slug: params.id } });
  if (!invitation || invitation.status !== "published") {
    return NextResponse.json({ error: "Davetiye bulunamadı" }, { status: 404 });
  }

  const rsvp = await prisma.rsvp.create({
    data: {
      invitationId: invitation.id,
      guestName: parsed.data.guestName,
      phone: parsed.data.phone,
      attending: parsed.data.attending,
      guestCount: parsed.data.guestCount,
      note: parsed.data.note,
    },
  });

  return NextResponse.json(rsvp, { status: 201 });
}

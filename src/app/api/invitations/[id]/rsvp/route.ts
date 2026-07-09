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

// Next.js eyni path səviyyəsindəki dinamik seqmentlərin eyni parametr adını
// istifadə etməsini tələb edir (bu qovluq [id]/route.ts ilə paylaşılır),
// buna görə seqment adı "id"-dir, amma burada əslində Invitation.slug dəyəri gəlir
// (POST /api/invitations/<slug>/rsvp — hər kəsə açıqdır, kimlik doğrulama yoxdur).
export async function POST(request: Request, { params }: { params: { id: string } }) {
  const body = await request.json();
  const parsed = rsvpSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Yanlış sorğu" }, { status: 400 });
  }

  const invitation = await prisma.invitation.findUnique({ where: { slug: params.id } });
  if (!invitation || invitation.status !== "published") {
    return NextResponse.json({ error: "Dəvətnamə tapılmadı" }, { status: 404 });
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

import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const rsvpSchema = z.object({
  slug: z.string().min(1),
  guestName: z.string().min(1),
  phone: z.string().optional(),
  attending: z.boolean(),
  guestCount: z.number().int().min(1).max(20).default(1),
  note: z.string().optional(),
});

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = rsvpSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Geçersiz istek" }, { status: 400 });
  }

  const invitation = await prisma.invitation.findUnique({
    where: { slug: parsed.data.slug },
  });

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

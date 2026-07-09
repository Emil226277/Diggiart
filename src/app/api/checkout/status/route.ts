import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
  const sessionId = new URL(request.url).searchParams.get("session_id");
  if (!sessionId) {
    return NextResponse.json({ error: "session_id tələb olunur" }, { status: 400 });
  }

  const checkoutSession = await stripe.checkout.sessions.retrieve(sessionId);
  const draftId = checkoutSession.metadata?.draftId;
  if (!draftId) {
    return NextResponse.json({ error: "Yanlış sessiya" }, { status: 404 });
  }

  const draft = await prisma.checkoutDraft.findUnique({ where: { id: draftId } });
  if (!draft) {
    return NextResponse.json({ error: "Tapılmadı" }, { status: 404 });
  }

  if (!draft.consumedInvitationId) {
    return NextResponse.json({ ready: false });
  }

  const invitation = await prisma.invitation.findUnique({
    where: { id: draft.consumedInvitationId },
    select: { slug: true },
  });

  if (!invitation) {
    return NextResponse.json({ ready: false });
  }

  return NextResponse.json({ ready: true, slug: invitation.slug });
}

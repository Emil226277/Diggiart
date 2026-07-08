import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { stripe } from "@/lib/stripe";
import { prisma } from "@/lib/prisma";
import { sendEmail, publishedInvitationEmail } from "@/lib/email";

export async function POST(request: Request) {
  const signature = request.headers.get("stripe-signature");
  const rawBody = await request.text();

  if (!signature) {
    return NextResponse.json({ error: "Eksik imza" }, { status: 400 });
  }

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(
      rawBody,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET ?? "",
    );
  } catch (error) {
    console.error("Webhook imza doğrulaması başarısız:", error);
    return NextResponse.json({ error: "Geçersiz imza" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const invitationId = session.metadata?.invitationId;

    if (invitationId) {
      const invitation = await prisma.invitation.update({
        where: { id: invitationId },
        data: {
          status: "published",
          stripePaymentId:
            typeof session.payment_intent === "string" ? session.payment_intent : session.id,
          publishedAt: new Date(),
        },
        include: { user: true },
      });

      const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
      const { subject, html } = publishedInvitationEmail({
        brideName: invitation.brideName,
        groomName: invitation.groomName,
        inviteUrl: `${appUrl}/invite/${invitation.slug}`,
      });

      await sendEmail({ to: invitation.user.email, subject, html });
    }
  }

  return NextResponse.json({ received: true });
}

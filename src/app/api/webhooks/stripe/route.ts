import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { stripe } from "@/lib/stripe";
import { prisma } from "@/lib/prisma";
import { sendEmail, publishedInvitationEmail } from "@/lib/email";
import { checkoutDraftPayloadSchema } from "@/lib/checkout-draft";
import { generateUniqueInvitationSlug } from "@/lib/slug";

export async function POST(request: Request) {
  const signature = request.headers.get("stripe-signature");
  const rawBody = await request.text();

  if (!signature) {
    return NextResponse.json({ error: "İmza çatışmır" }, { status: 400 });
  }

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(
      rawBody,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET ?? "",
    );
  } catch (error) {
    console.error("Webhook imza doğrulaması uğursuz oldu:", error);
    return NextResponse.json({ error: "Yanlış imza" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const draftId = session.metadata?.draftId;

    if (draftId) {
      const draft = await prisma.checkoutDraft.findUnique({ where: { id: draftId } });

      // Stripe aynı event'i birden fazla kez gönderebilir — idempotent davran.
      if (draft && !draft.consumedInvitationId) {
        const payload = checkoutDraftPayloadSchema.parse(draft.payload);
        const slug = await generateUniqueInvitationSlug(payload.brideName, payload.groomName);
        const stripePaymentId =
          typeof session.payment_intent === "string" ? session.payment_intent : session.id;

        const invitation = await prisma.$transaction(async (tx) => {
          const created = await tx.invitation.create({
            data: {
              userId: draft.userId,
              themeId: payload.themeId,
              slug,
              brideName: payload.brideName,
              groomName: payload.groomName,
              weddingDate: payload.weddingDate,
              venueName: payload.venueName,
              venueAddress: payload.venueAddress,
              storyText: payload.storyText,
              language: payload.language,
              customStyles: payload.customStyles,
              musicUrl: payload.musicUrl,
              giftEnabled: payload.giftEnabled,
              giftIban: payload.giftIban,
              giftAccountHolder: payload.giftAccountHolder,
              status: "published",
              publishedAt: new Date(),
              stripePaymentId,
              timelineItems: {
                create: payload.timelineItems.map((item, index) => ({
                  time: item.time,
                  title: item.title,
                  description: item.description,
                  sortOrder: index,
                })),
              },
              menuItems: {
                create: payload.menuItems.map((item, index) => ({
                  category: item.category,
                  name: item.name,
                  sortOrder: index,
                })),
              },
              photos: {
                create: payload.photos.map((photo, index) => ({
                  storageKey: photo.storageKey,
                  sortOrder: index,
                })),
              },
            },
            include: { user: true },
          });

          await tx.checkoutDraft.update({
            where: { id: draft.id },
            data: { consumedInvitationId: created.id },
          });

          return created;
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
  }

  return NextResponse.json({ received: true });
}

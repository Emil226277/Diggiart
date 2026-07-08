import { NextResponse } from "next/server";
import { z } from "zod";
import { requireOwnedInvitation } from "@/lib/invitation-auth";
import { stripe, getPriceAmount, getPriceCurrency } from "@/lib/stripe";

const checkoutSchema = z.object({
  invitationId: z.string().min(1),
});

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = checkoutSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Geçersiz istek" }, { status: 400 });
  }

  const { invitation } = await requireOwnedInvitation(parsed.data.invitationId);
  if (!invitation) {
    return NextResponse.json({ error: "Bulunamadı" }, { status: 404 });
  }

  if (invitation.status === "published") {
    return NextResponse.json({ error: "Davetiye zaten yayınlanmış" }, { status: 409 });
  }

  if (!invitation.brideName || !invitation.groomName) {
    return NextResponse.json({ error: "Lütfen önce davetiye bilgilerini doldurun" }, { status: 400 });
  }

  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

  const checkoutSession = await stripe.checkout.sessions.create({
    mode: "payment",
    payment_method_types: ["card"],
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: getPriceCurrency(),
          unit_amount: getPriceAmount(),
          product_data: {
            name: "Diggiart Dijital Düğün Davetiyesi",
            description: `${invitation.brideName} & ${invitation.groomName}`,
          },
        },
      },
    ],
    metadata: {
      invitationId: invitation.id,
    },
    success_url: `${appUrl}/invite/${invitation.slug}?payment=success`,
    cancel_url: `${appUrl}/onboarding?step=4&invitationId=${invitation.id}`,
  });

  return NextResponse.json({ url: checkoutSession.url });
}

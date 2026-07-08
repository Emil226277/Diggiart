import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import type { Prisma } from "@prisma/client";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { stripe, getPriceAmount, getPriceCurrency } from "@/lib/stripe";
import { checkoutDraftPayloadSchema } from "@/lib/checkout-draft";

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Yetkisiz erişim" }, { status: 401 });
  }

  const body = await request.json();
  const parsed = checkoutDraftPayloadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Geçersiz istek", issues: parsed.error.issues }, { status: 400 });
  }

  const theme = await prisma.theme.findUnique({ where: { id: parsed.data.themeId } });
  if (!theme || theme.status !== "published") {
    return NextResponse.json({ error: "Tema bulunamadı" }, { status: 404 });
  }

  const draft = await prisma.checkoutDraft.create({
    data: {
      userId: session.user.id,
      payload: parsed.data as unknown as Prisma.InputJsonValue,
    },
  });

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
            description: `${parsed.data.brideName} & ${parsed.data.groomName}`,
          },
        },
      },
    ],
    metadata: {
      draftId: draft.id,
    },
    success_url: `${appUrl}/onboarding/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${appUrl}/onboarding`,
  });

  return NextResponse.json({ url: checkoutSession.url });
}

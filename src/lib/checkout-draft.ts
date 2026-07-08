import { z } from "zod";

// Onboarding'de toplanan ve ödeme öncesi CheckoutDraft.payload olarak saklanan
// tüm form verisinin şeması. Hem /api/checkout (yazarken) hem de webhook
// (okurken) bu şemayla doğrular.
export const checkoutDraftPayloadSchema = z.object({
  themeId: z.string().min(1),
  brideName: z.string().min(1),
  groomName: z.string().min(1),
  weddingDate: z.coerce.date(),
  venueName: z.string().optional(),
  venueAddress: z.string().optional(),
  storyText: z.string().optional(),
  language: z.enum(["tr", "en"]).default("tr"),
  timelineItems: z
    .array(
      z.object({
        time: z.string().min(1),
        title: z.string().min(1),
        description: z.string().optional(),
      }),
    )
    .default([]),
  menuItems: z
    .array(
      z.object({
        category: z.string().min(1),
        name: z.string().min(1),
      }),
    )
    .default([]),
  photos: z.array(z.object({ storageKey: z.string().min(1) })).default([]),
  musicUrl: z.string().optional(),
  giftEnabled: z.boolean().default(false),
  giftIban: z.string().optional(),
  giftAccountHolder: z.string().optional(),
  customStyles: z
    .record(
      z.object({
        color: z.string().optional(),
        fontFamily: z.string().optional(),
      }),
    )
    .default({}),
});

export type CheckoutDraftPayload = z.infer<typeof checkoutDraftPayloadSchema>;

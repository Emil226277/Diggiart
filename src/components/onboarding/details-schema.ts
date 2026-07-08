import { z } from "zod";

export const detailsFormSchema = z.object({
  brideName: z.string().min(1, "Gelin adı gerekli"),
  groomName: z.string().min(1, "Damat adı gerekli"),
  weddingDate: z.string().min(1, "Düğün tarihi gerekli"),
  venueName: z.string().optional(),
  venueAddress: z.string().optional(),
  storyText: z.string().optional(),
  language: z.enum(["tr", "en"]),
  giftEnabled: z.boolean(),
  giftIban: z.string().optional(),
  giftAccountHolder: z.string().optional(),
});

export type DetailsFormValues = z.infer<typeof detailsFormSchema>;

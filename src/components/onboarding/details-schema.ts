import { z } from "zod";

export const detailsFormSchema = z.object({
  brideName: z.string().min(1, "Gəlinin adı vacibdir"),
  groomName: z.string().min(1, "Bəyin adı vacibdir"),
  weddingDate: z.string().min(1, "Toy tarixi vacibdir"),
  venueName: z.string().optional(),
  venueAddress: z.string().optional(),
  storyText: z.string().optional(),
  language: z.enum(["az", "en"]),
  giftEnabled: z.boolean(),
  giftIban: z.string().optional(),
  giftAccountHolder: z.string().optional(),
});

export type DetailsFormValues = z.infer<typeof detailsFormSchema>;

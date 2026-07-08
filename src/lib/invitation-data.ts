import type { BoundData } from "@/lib/demo-bound-data";

export function formatWeddingDate(date: Date | string, language: "tr" | "en" = "tr") {
  const d = new Date(date);
  return new Intl.DateTimeFormat(language === "tr" ? "tr-TR" : "en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(d);
}

export interface InvitationForBoundData {
  brideName: string;
  groomName: string;
  weddingDate: Date | string;
  venueName?: string | null;
  venueAddress?: string | null;
  storyText?: string | null;
  language?: "tr" | "en";
  photos: Array<{ url: string }>;
}

/** Gerçek (veya taslak) davetiye verisini ThemeRenderer'ın beklediği BoundData şekline çevirir. */
export function mapInvitationToBoundData(invitation: InvitationForBoundData): BoundData {
  const photoEntries = Object.fromEntries(
    invitation.photos.map((photo, index) => [`photo_${index + 1}`, photo.url]),
  );

  return {
    brideName: invitation.brideName,
    groomName: invitation.groomName,
    weddingDate: formatWeddingDate(invitation.weddingDate, invitation.language ?? "tr"),
    venueName: invitation.venueName ?? undefined,
    venueAddress: invitation.venueAddress ?? undefined,
    storyText: invitation.storyText ?? undefined,
    ...photoEntries,
  };
}

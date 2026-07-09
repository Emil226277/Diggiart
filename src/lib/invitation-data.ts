import type { BoundData } from "@/lib/demo-bound-data";

export function formatWeddingDate(date: Date | string, language: "az" | "en" = "az") {
  const d = new Date(date);
  return new Intl.DateTimeFormat(language === "az" ? "az-AZ" : "en-US", {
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
  language?: "az" | "en";
  photos: Array<{ url: string }>;
}

/** Əsl (və ya taslaq) dəvətnamə məlumatını ThemeRenderer-in gözlədiyi BoundData formasına çevirir. */
export function mapInvitationToBoundData(invitation: InvitationForBoundData): BoundData {
  const photoEntries = Object.fromEntries(
    invitation.photos.map((photo, index) => [`photo_${index + 1}`, photo.url]),
  );

  return {
    brideName: invitation.brideName,
    groomName: invitation.groomName,
    weddingDate: formatWeddingDate(invitation.weddingDate, invitation.language ?? "az"),
    venueName: invitation.venueName ?? undefined,
    venueAddress: invitation.venueAddress ?? undefined,
    storyText: invitation.storyText ?? undefined,
    ...photoEntries,
  };
}

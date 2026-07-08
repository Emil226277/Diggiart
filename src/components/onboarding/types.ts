import type { ThemeSchema } from "@/types/theme";

export interface OnboardingTheme {
  id: string;
  name: string;
  slug: string;
  thumbnailUrl: string | null;
  publishedSchema: unknown;
}

export interface DraftTimelineItem {
  time: string;
  title: string;
  description?: string;
}

export interface DraftMenuItem {
  category: string;
  name: string;
}

export interface DraftPhoto {
  id: string;
  storageKey: string;
  url: string;
}

export interface DraftInvitation {
  id: string;
  slug: string;
  themeId: string;
  brideName: string;
  groomName: string;
  weddingDate: string;
  venueName: string;
  venueAddress: string;
  storyText: string;
  language: "tr" | "en";
  primaryColor: string;
  font: string;
  timelineItems: DraftTimelineItem[];
  menuItems: DraftMenuItem[];
  photos: DraftPhoto[];
}

export function getThemeSchema(theme: OnboardingTheme): ThemeSchema | null {
  if (!theme.publishedSchema) return null;
  return theme.publishedSchema as ThemeSchema;
}

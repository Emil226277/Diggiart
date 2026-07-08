import type { InvitationCustomStyles } from "@/types/theme";

export interface RenderTimelineItem {
  id: string;
  time: string;
  title: string;
  description?: string | null;
}

export interface RenderMenuItem {
  id: string;
  category: string;
  name: string;
}

export interface RenderPhoto {
  id: string;
  url: string;
}

export interface InvitationRenderData {
  brideName: string;
  groomName: string;
  weddingDate: string | Date;
  venueName?: string | null;
  venueAddress?: string | null;
  storyText?: string | null;
  language: "tr" | "en";
  customStyles?: InvitationCustomStyles | null;
  timelineItems: RenderTimelineItem[];
  menuItems: RenderMenuItem[];
  photos: RenderPhoto[];
  /** RSVP formu bu slug'a POST atar (public /invite/[slug] sayfası için). */
  slug: string;
}

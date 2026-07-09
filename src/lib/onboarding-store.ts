import { create } from "zustand";
import type { CheckoutDraftPayload } from "./checkout-draft";

export interface OnboardingPhoto {
  storageKey: string;
  url: string;
}

export interface OnboardingTimelineItem {
  time: string;
  title: string;
  description?: string;
}

export interface OnboardingMenuItem {
  category: string;
  name: string;
}

export interface OnboardingTheme {
  id: string;
  name: string;
  slug: string;
  thumbnailUrl: string | null;
  publishedSchema: unknown;
}

export interface OnboardingCustomStyle {
  color?: string;
  fontFamily?: string;
}

export type OnboardingStep = 1 | 2 | 3 | 4;

interface DetailFields {
  brideName: string;
  groomName: string;
  weddingDate: string;
  venueName: string;
  venueAddress: string;
  storyText: string;
  language: "az" | "en";
  musicUrl: string;
  giftEnabled: boolean;
  giftIban: string;
  giftAccountHolder: string;
}

interface OnboardingState extends DetailFields {
  step: OnboardingStep;
  /** Bu onboarding oturumuna özgü rastgele token — ödeme öncesi R2 yüklemelerini gruplar. */
  draftToken: string;

  theme: OnboardingTheme | null;

  timelineItems: OnboardingTimelineItem[];
  menuItems: OnboardingMenuItem[];
  photos: OnboardingPhoto[];
  customStyles: Record<string, OnboardingCustomStyle>;

  device: "desktop" | "mobile";

  setStep: (step: OnboardingStep) => void;
  setTheme: (theme: OnboardingTheme) => void;
  updateDetails: (patch: Partial<DetailFields>) => void;
  setDevice: (device: "desktop" | "mobile") => void;

  addTimelineItem: () => void;
  updateTimelineItem: (index: number, patch: Partial<OnboardingTimelineItem>) => void;
  removeTimelineItem: (index: number) => void;

  addMenuItem: () => void;
  updateMenuItem: (index: number, patch: Partial<OnboardingMenuItem>) => void;
  removeMenuItem: (index: number) => void;

  addPhoto: (photo: OnboardingPhoto) => void;
  removePhoto: (storageKey: string) => void;
  reorderPhotos: (orderedKeys: string[]) => void;

  setCustomStyle: (elementId: string, patch: OnboardingCustomStyle) => void;

  toPayload: () => Omit<CheckoutDraftPayload, "weddingDate"> & { weddingDate: string };
}

function createDraftToken() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `draft-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

const initialDetailFields: DetailFields = {
  brideName: "",
  groomName: "",
  weddingDate: "",
  venueName: "",
  venueAddress: "",
  storyText: "",
  language: "az",
  musicUrl: "",
  giftEnabled: false,
  giftIban: "",
  giftAccountHolder: "",
};

export const useOnboardingStore = create<OnboardingState>((set, get) => ({
  step: 1,
  draftToken: createDraftToken(),
  theme: null,
  ...initialDetailFields,
  timelineItems: [],
  menuItems: [],
  photos: [],
  customStyles: {},
  device: "desktop",

  setStep: (step) => set({ step }),
  setTheme: (theme) => set({ theme }),
  updateDetails: (patch) => set(patch),
  setDevice: (device) => set({ device }),

  addTimelineItem: () =>
    set((s) => ({ timelineItems: [...s.timelineItems, { time: "", title: "" }] })),
  updateTimelineItem: (index, patch) =>
    set((s) => ({
      timelineItems: s.timelineItems.map((item, i) => (i === index ? { ...item, ...patch } : item)),
    })),
  removeTimelineItem: (index) =>
    set((s) => ({ timelineItems: s.timelineItems.filter((_, i) => i !== index) })),

  addMenuItem: () => set((s) => ({ menuItems: [...s.menuItems, { category: "", name: "" }] })),
  updateMenuItem: (index, patch) =>
    set((s) => ({
      menuItems: s.menuItems.map((item, i) => (i === index ? { ...item, ...patch } : item)),
    })),
  removeMenuItem: (index) => set((s) => ({ menuItems: s.menuItems.filter((_, i) => i !== index) })),

  addPhoto: (photo) => set((s) => ({ photos: [...s.photos, photo] })),
  removePhoto: (storageKey) =>
    set((s) => ({ photos: s.photos.filter((p) => p.storageKey !== storageKey) })),
  reorderPhotos: (orderedKeys) =>
    set((s) => ({
      photos: orderedKeys
        .map((key) => s.photos.find((p) => p.storageKey === key))
        .filter((p): p is OnboardingPhoto => Boolean(p)),
    })),

  setCustomStyle: (elementId, patch) =>
    set((s) => ({
      customStyles: {
        ...s.customStyles,
        [elementId]: { ...s.customStyles[elementId], ...patch },
      },
    })),

  toPayload: () => {
    const s = get();
    return {
      themeId: s.theme?.id ?? "",
      brideName: s.brideName,
      groomName: s.groomName,
      weddingDate: s.weddingDate,
      venueName: s.venueName || undefined,
      venueAddress: s.venueAddress || undefined,
      storyText: s.storyText || undefined,
      language: s.language,
      timelineItems: s.timelineItems.filter((i) => i.time && i.title),
      menuItems: s.menuItems.filter((i) => i.category && i.name),
      photos: s.photos.map((p) => ({ storageKey: p.storageKey })),
      musicUrl: s.musicUrl || undefined,
      giftEnabled: s.giftEnabled,
      giftIban: s.giftIban || undefined,
      giftAccountHolder: s.giftAccountHolder || undefined,
      customStyles: s.customStyles,
    };
  },
}));

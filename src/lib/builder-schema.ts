import { z } from "zod";

// ============================================
// Admin Tema Builder — Theme.schema / publishedSchema JSON formatı
//
// Bu, müşteri tarafındaki eski blok-tabanlı ThemeSchema'dan (src/types/theme.ts)
// FARKLI, serbest konumlandırmalı (canvas) bir formattır. Müşteri tarafı
// (onboarding, /invite/[slug]) henüz bu formata geçmedi — sadece admin
// builder bunu üretir/düzenler.
// ============================================

export const ELEMENT_TYPES = [
  "text",
  "image",
  "icon",
  "shape",
  "video",
  "button",
  "spacer",
] as const;

export const elementTypeSchema = z.enum(ELEMENT_TYPES);
export type ElementType = z.infer<typeof elementTypeSchema>;

export const SECTION_TYPES = [
  "hero",
  "names",
  "countdown",
  "gallery",
  "timeline",
  "menu",
  "venue",
  "gift",
  "rsvp",
  "footer",
  "blank",
] as const;

export const sectionTypeSchema = z.enum(SECTION_TYPES);
export type SectionType = z.infer<typeof sectionTypeSchema>;

export const positionSchema = z.object({
  x: z.number(),
  y: z.number(),
  width: z.number().min(1),
  height: z.number().min(1),
  rotate: z.number().default(0),
  zIndex: z.number().default(1),
});
export type ElementPosition = z.infer<typeof positionSchema>;

// Tüm element tiplerinin stil alanlarının üst kümesi (tümü opsiyonel).
// Sağ panel, element.type'a göre yalnızca ilgili alanları gösterir.
export const elementStyleSchema = z
  .object({
    // text / button
    fontFamily: z.string().optional(),
    fontSize: z.number().optional(),
    color: z.string().optional(),
    fontWeight: z.number().optional(),
    align: z.enum(["left", "center", "right"]).optional(),
    lineHeight: z.number().optional(),
    letterSpacing: z.number().optional(),
    // image / icon / shape ortak
    borderRadius: z.number().optional(),
    opacity: z.number().optional(),
    objectFit: z.enum(["cover", "contain", "fill"]).optional(),
    // shape
    shapeType: z.enum(["rectangle", "circle", "line"]).optional(),
    fill: z.string().optional(),
    strokeColor: z.string().optional(),
    strokeWidth: z.number().optional(),
    // button
    backgroundColor: z.string().optional(),
    textColor: z.string().optional(),
    // icon
    iconName: z.string().optional(),
    iconColor: z.string().optional(),
  })
  .partial();
export type ElementStyle = z.infer<typeof elementStyleSchema>;

export const customerPermissionsSchema = z
  .object({
    canEditColor: z.boolean().default(false),
    canEditFont: z.boolean().default(false),
  })
  .partial();
export type CustomerPermissions = z.infer<typeof customerPermissionsSchema>;

export const elementSchema = z.object({
  id: z.string(),
  type: elementTypeSchema,
  /** null ise sabit içerik (content/src) kullanılır; değilse müşteri verisine bağlıdır. */
  boundTo: z.string().nullable().default(null),
  /** Sabit metin / buton etiketi / ikon adı fallback'i. */
  content: z.string().default(""),
  /** image/video elementleri için R2 URL'i (boundTo null iken). */
  src: z.string().default(""),
  /** button elementi için link hedefi (ör. "#rsvp"). */
  href: z.string().default(""),
  position: positionSchema,
  style: elementStyleSchema.default({}),
  customerPermissions: customerPermissionsSchema.default({}),
  hideOnMobile: z.boolean().default(false),
});
export type ThemeElement = z.infer<typeof elementSchema>;

export const sectionBackgroundSchema = z.object({
  type: z.enum(["image", "video", "color"]).default("color"),
  value: z.string().default("#ffffff"),
});
export type SectionBackground = z.infer<typeof sectionBackgroundSchema>;

export const sectionSchema = z.object({
  id: z.string(),
  type: sectionTypeSchema,
  order: z.number(),
  hidden: z.boolean().default(false),
  background: sectionBackgroundSchema.default({ type: "color", value: "#ffffff" }),
  height: z.string().default("100vh"),
  elements: z.array(elementSchema).default([]),
});
export type Section = z.infer<typeof sectionSchema>;

export const builderThemeSchema = z.object({
  version: z.literal(1).default(1),
  sections: z.array(sectionSchema).default([]),
});
export type BuilderThemeSchema = z.infer<typeof builderThemeSchema>;

export function parseBuilderThemeSchema(input: unknown): BuilderThemeSchema {
  const result = builderThemeSchema.safeParse(input);
  if (result.success) return result.data;
  return { version: 1, sections: [] };
}

export function emptyThemeSchema(): BuilderThemeSchema {
  return { version: 1, sections: [] };
}

export const SECTION_TYPE_LABELS: Record<SectionType, string> = {
  hero: "Hero",
  names: "İsimler",
  countdown: "Geri Sayım",
  gallery: "Galeri",
  timeline: "Timeline",
  menu: "Menü",
  venue: "Mekan",
  gift: "Hediye",
  rsvp: "RSVP",
  footer: "Footer",
  blank: "Boş",
};

export const ELEMENT_TYPE_LABELS: Record<ElementType, string> = {
  text: "Metin",
  image: "Foto Çerçevesi",
  icon: "İkon",
  shape: "Dekoratif Şekil",
  video: "Video Bloğu",
  button: "Buton",
  spacer: "Boşluk",
};

// Müşteri verisine bağlanabilecek alanlar — sağ panelde "Veri Bağlama" dropdown'ı.
export const BOUND_FIELD_OPTIONS: Array<{ value: string | null; label: string }> = [
  { value: null, label: "Sabit içerik" },
  { value: "brideName", label: "Gelin Adı" },
  { value: "groomName", label: "Damat Adı" },
  { value: "weddingDate", label: "Düğün Tarihi" },
  { value: "venueName", label: "Mekan Adı" },
  { value: "venueAddress", label: "Mekan Adresi" },
  { value: "storyText", label: "Hikaye Metni" },
  ...Array.from({ length: 10 }, (_, i) => ({
    value: `photo_${i + 1}`,
    label: `Foto ${i + 1}`,
  })),
];

let elementIdCounter = 0;
export function createElementId() {
  elementIdCounter += 1;
  return `el_${Date.now().toString(36)}_${elementIdCounter}`;
}

let sectionIdCounter = 0;
export function createSectionId() {
  sectionIdCounter += 1;
  return `sec_${Date.now().toString(36)}_${sectionIdCounter}`;
}

/** Yeni bölüm eklerken tipe göre makul bir başlangıç içeriği üretir. */
export function createSectionFromType(type: SectionType, order: number): Section {
  const id = createSectionId();
  const base: Section = {
    id,
    type,
    order,
    hidden: false,
    background: { type: "color", value: "#faf6f0" },
    height: "100vh",
    elements: [],
  };

  function textElement(
    boundTo: string | null,
    content: string,
    x: number,
    y: number,
    width: number,
    fontSize: number,
  ): ThemeElement {
    return {
      id: createElementId(),
      type: "text",
      boundTo,
      content,
      src: "",
      href: "",
      position: { x, y, width, height: fontSize * 1.6, rotate: 0, zIndex: 1 },
      style: {
        fontFamily: "Cormorant Garamond",
        fontSize,
        color: "#2b2320",
        fontWeight: 400,
        align: "center",
      },
      customerPermissions: { canEditColor: true, canEditFont: false },
      hideOnMobile: false,
    };
  }

  switch (type) {
    case "hero":
      base.height = "100vh";
      base.elements = [
        textElement(null, "Düğünümüze Davetlisiniz", 120, 260, 600, 22),
        textElement("brideName", "Gelin", 120, 320, 280, 56),
        textElement("groomName", "Damat", 440, 320, 280, 56),
        textElement("weddingDate", "Tarih", 120, 420, 600, 20),
      ];
      break;
    case "names":
      base.height = "60vh";
      base.elements = [
        textElement("brideName", "Gelin", 80, 100, 300, 48),
        textElement(null, "&", 380, 110, 60, 40),
        textElement("groomName", "Damat", 460, 100, 300, 48),
      ];
      break;
    case "countdown":
      base.height = "40vh";
      base.elements = [textElement(null, "Geri Sayım", 120, 80, 600, 32)];
      break;
    case "footer":
      base.height = "30vh";
      base.elements = [
        textElement("brideName", "Gelin", 260, 60, 120, 28),
        textElement(null, "&", 380, 60, 40, 28),
        textElement("groomName", "Damat", 420, 60, 120, 28),
      ];
      break;
    default:
      base.height = "60vh";
      base.elements = [textElement(null, SECTION_TYPE_LABELS[type], 120, 100, 600, 32)];
  }

  return base;
}

/** Element paletinden yeni bir eleman eklerken makul bir başlangıç boyutu. */
export function defaultPositionForType(type: ElementType): ElementPosition {
  switch (type) {
    case "text":
      return { x: 100, y: 100, width: 320, height: 48, rotate: 0, zIndex: 1 };
    case "image":
      return { x: 100, y: 100, width: 300, height: 300, rotate: 0, zIndex: 1 };
    case "icon":
      return { x: 100, y: 100, width: 48, height: 48, rotate: 0, zIndex: 1 };
    case "shape":
      return { x: 100, y: 100, width: 200, height: 4, rotate: 0, zIndex: 1 };
    case "video":
      return { x: 100, y: 100, width: 400, height: 225, rotate: 0, zIndex: 1 };
    case "button":
      return { x: 100, y: 100, width: 180, height: 48, rotate: 0, zIndex: 1 };
    case "spacer":
      return { x: 100, y: 100, width: 100, height: 60, rotate: 0, zIndex: 1 };
    default:
      return { x: 100, y: 100, width: 200, height: 100, rotate: 0, zIndex: 1 };
  }
}

export function defaultStyleForType(type: ElementType): ElementStyle {
  switch (type) {
    case "text":
      return { fontFamily: "Inter", fontSize: 20, color: "#2b2320", fontWeight: 400, align: "center" };
    case "shape":
      return { shapeType: "rectangle", fill: "#c94a5c" };
    case "icon":
      return { iconName: "Heart", iconColor: "#c94a5c" };
    case "button":
      return {
        backgroundColor: "#c94a5c",
        textColor: "#ffffff",
        borderRadius: 999,
        fontFamily: "Inter",
        fontSize: 16,
        fontWeight: 500,
      };
    case "image":
    case "video":
      return { objectFit: "cover", borderRadius: 0, opacity: 1 };
    default:
      return {};
  }
}

export function defaultContentForType(type: ElementType): string {
  switch (type) {
    case "text":
      return "Yeni Metin";
    case "button":
      return "Buton";
    default:
      return "";
  }
}

export function createElement(
  type: ElementType,
  overrides: { position?: Partial<ElementPosition>; boundTo?: string | null } = {},
): ThemeElement {
  return {
    id: createElementId(),
    type,
    boundTo: overrides.boundTo ?? null,
    content: defaultContentForType(type),
    src: "",
    href: "",
    position: { ...defaultPositionForType(type), ...overrides.position },
    style: defaultStyleForType(type),
    customerPermissions: { canEditColor: false, canEditFont: false },
    hideOnMobile: false,
  };
}

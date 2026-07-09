import { z } from "zod";

// ============================================
// Admin Tema Builder — Theme.schema / publishedSchema JSON formatı
//
// Bu, müştəri tərəfindəki köhnə blok-əsaslı ThemeSchema-dan (src/types/theme.ts)
// FƏRQLİ, sərbəst yerləşdirməli (canvas) bir formatdır. Müştəri tərəfi
// (onboarding, /invite/[slug]) hələ bu formata keçməyib — yalnız admin
// builder bunu yaradır/redaktə edir.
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

// Bütün element tiplərinin stil sahələrinin üst çoxluğu (hamısı opsional).
// Sağ panel, element.type-a görə yalnız uyğun sahələri göstərir.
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
    shapeType: z.enum(["rectangle", "circle", "line", "triangle", "diamond", "arch"]).optional(),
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
  /** null olarsa sabit məzmun (content/src) istifadə olunur; deyilsə müştəri məlumatına bağlıdır. */
  boundTo: z.string().nullable().default(null),
  /** Sabit mətn / düymə etiketi / ikon adı fallback-i. */
  content: z.string().default(""),
  /** image/video elementləri üçün R2 URL-i (boundTo null olduqda). */
  src: z.string().default(""),
  /** button elementi üçün link hədəfi (məs. "#rsvp"). */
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
  // Yalnız "countdown" və "timeline" tipli bölmələr üçün: /invite səhifəsindəki
  // funksional widget-in hansı hazır dizaynla göstəriləcəyini seçir
  // (bax: COUNTDOWN_VARIANTS / TIMELINE_VARIANTS).
  variant: z.string().optional(),
});
export type Section = z.infer<typeof sectionSchema>;

export const COUNTDOWN_VARIANTS = ["cards", "minimal", "circles"] as const;
export type CountdownVariant = (typeof COUNTDOWN_VARIANTS)[number];
export const COUNTDOWN_VARIANT_LABELS: Record<CountdownVariant, string> = {
  cards: "Kartlar",
  minimal: "Minimal",
  circles: "Dairələr",
};

export const TIMELINE_VARIANTS = ["line", "cards"] as const;
export type TimelineVariant = (typeof TIMELINE_VARIANTS)[number];
export const TIMELINE_VARIANT_LABELS: Record<TimelineVariant, string> = {
  line: "Xətt",
  cards: "Kartlar",
};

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
  names: "Adlar",
  countdown: "Geri Sayım",
  gallery: "Qalereya",
  timeline: "Timeline",
  menu: "Menyu",
  venue: "Məkan",
  gift: "Hədiyyə",
  rsvp: "RSVP",
  footer: "Footer",
  blank: "Boş",
};

export const ELEMENT_TYPE_LABELS: Record<ElementType, string> = {
  text: "Mətn",
  image: "Foto Çərçivəsi",
  icon: "İkon",
  shape: "Dekorativ Forma",
  video: "Video Blok",
  button: "Düymə",
  spacer: "Boşluq",
};

// Müştəri məlumatına bağlana biləcək sahələr — sağ paneldəki "Məlumat Bağlama" dropdown'ı.
export const BOUND_FIELD_OPTIONS: Array<{ value: string | null; label: string }> = [
  { value: null, label: "Sabit məzmun" },
  { value: "brideName", label: "Gəlinin Adı" },
  { value: "groomName", label: "Bəyin Adı" },
  { value: "weddingDate", label: "Toy Tarixi" },
  { value: "venueName", label: "Məkan Adı" },
  { value: "venueAddress", label: "Məkan Ünvanı" },
  { value: "storyText", label: "Hekayə Mətni" },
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
        textElement(null, "Toyumuza Dəvətlisiniz", 120, 260, 600, 22),
        textElement("brideName", "Gəlin", 120, 320, 280, 56),
        textElement("groomName", "Bəy", 440, 320, 280, 56),
        textElement("weddingDate", "Tarix", 120, 420, 600, 20),
      ];
      break;
    case "names":
      base.height = "60vh";
      base.elements = [
        textElement("brideName", "Gəlin", 80, 100, 300, 48),
        textElement(null, "&", 380, 110, 60, 40),
        textElement("groomName", "Bəy", 460, 100, 300, 48),
      ];
      break;
    case "countdown": {
      base.height = "40vh";
      base.variant = "cards";
      const unitLabels = ["Gün", "Saat", "Dəqiqə", "Saniyə"];
      const unitElements = unitLabels.flatMap((label, i) => {
        const x = 120 + i * 150;
        return [
          textElement(null, "00", x, 130, 120, 48),
          textElement(null, label, x, 190, 120, 16),
        ];
      });
      base.elements = [
        textElement("weddingDate", "Böyük Günə Qalan Vaxt", 120, 60, 600, 28),
        ...unitElements,
      ];
      break;
    }
    case "timeline": {
      base.height = "60vh";
      base.variant = "line";
      base.elements = [
        textElement(null, "Proqram", 120, 60, 600, 32),
        textElement(null, "18:00 — Qarşılama", 120, 140, 500, 22),
        textElement(null, "19:00 — Nikah mərasimi", 120, 180, 500, 22),
        textElement(null, "20:00 — Şam yeməyi", 120, 220, 500, 22),
      ];
      break;
    }
    case "footer":
      base.height = "30vh";
      base.elements = [
        textElement("brideName", "Gəlin", 260, 60, 120, 28),
        textElement(null, "&", 380, 60, 40, 28),
        textElement("groomName", "Bəy", 420, 60, 120, 28),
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
      return "Yeni Mətn";
    case "button":
      return "Düymə";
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

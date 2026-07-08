// Tema JSON şeması — Theme.schema / Theme.publishedSchema alanlarında saklanır.
// Admin builder bu yapıyı düzenler; ThemeRenderer bunu invitation verisiyle birleştirip render eder.

export type ThemeBlockType =
  | "hero"
  | "countdown"
  | "story"
  | "timeline"
  | "menu"
  | "gallery"
  | "rsvpForm"
  | "footer";

export interface ThemeBlockBase {
  id: string;
  type: ThemeBlockType;
  /** false ise blok render edilmez (admin builder'da toggle edilebilir). */
  visible?: boolean;
}

export interface HeroBlockProps extends ThemeBlockBase {
  type: "hero";
  props?: {
    subtitle?: string;
    /** photos dizisindeki index, arka plan fotoğrafı olarak kullanılır. */
    backgroundPhotoIndex?: number;
  };
}

export interface CountdownBlockProps extends ThemeBlockBase {
  type: "countdown";
  props?: { title?: string };
}

export interface StoryBlockProps extends ThemeBlockBase {
  type: "story";
  props?: { title?: string };
}

export interface TimelineBlockProps extends ThemeBlockBase {
  type: "timeline";
  props?: { title?: string };
}

export interface MenuBlockProps extends ThemeBlockBase {
  type: "menu";
  props?: { title?: string };
}

export interface GalleryBlockProps extends ThemeBlockBase {
  type: "gallery";
  props?: { title?: string };
}

export interface RsvpFormBlockProps extends ThemeBlockBase {
  type: "rsvpForm";
  props?: { title?: string; description?: string };
}

export interface FooterBlockProps extends ThemeBlockBase {
  type: "footer";
  props?: { note?: string };
}

export type ThemeBlock =
  | HeroBlockProps
  | CountdownBlockProps
  | StoryBlockProps
  | TimelineBlockProps
  | MenuBlockProps
  | GalleryBlockProps
  | RsvpFormBlockProps
  | FooterBlockProps;

export interface ThemePalette {
  primary?: string;
  background?: string;
  text?: string;
}

export interface ThemeFonts {
  heading?: string;
  body?: string;
}

export interface ThemeCustomizationOptions {
  /** Müşterinin onboarding'de seçebileceği renk seçenekleri (hex). */
  colors?: string[];
  /** Müşterinin onboarding'de seçebileceği font seçenekleri. */
  fonts?: string[];
}

export interface ThemeSchema {
  version: number;
  palette?: ThemePalette;
  fonts?: ThemeFonts;
  blocks: ThemeBlock[];
  allowedCustomization?: ThemeCustomizationOptions;
}

// Müşterinin onboarding'de seçtiği değerler — Invitation.customStyles alanında saklanır.
export interface InvitationCustomStyles {
  primaryColor?: string;
  font?: string;
}

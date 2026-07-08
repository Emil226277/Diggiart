import type { ThemeSchema } from "@/types/theme";

// Geliştirme/seed sırasında ThemeRenderer'ı test etmek için sabit örnek şema.
export const demoThemeSchema: ThemeSchema = {
  version: 1,
  palette: {
    primary: "#c94a5c",
    background: "#faf6f0",
    text: "#2b2320",
  },
  fonts: {
    heading: "Cormorant Garamond",
    body: "Inter",
  },
  allowedCustomization: {
    colors: ["#c94a5c", "#4a7c94", "#6a994e", "#b08968"],
    fonts: ["Cormorant Garamond", "Playfair Display", "Great Vibes"],
  },
  blocks: [
    { id: "hero", type: "hero", visible: true, props: { subtitle: "Düğünümüze davetlisiniz" } },
    { id: "countdown", type: "countdown", visible: true, props: { title: "Geri Sayım" } },
    { id: "story", type: "story", visible: true, props: { title: "Hikayemiz" } },
    { id: "timeline", type: "timeline", visible: true, props: { title: "Program" } },
    { id: "menu", type: "menu", visible: true, props: { title: "Menü" } },
    { id: "gallery", type: "gallery", visible: true, props: { title: "Anılarımız" } },
    {
      id: "rsvp",
      type: "rsvpForm",
      visible: true,
      props: { title: "Katılım Bildirimi", description: "Lütfen 1 hafta içinde bildirin." },
    },
    { id: "footer", type: "footer", visible: true, props: { note: "Sizi aramızda görmek isteriz." } },
  ],
};

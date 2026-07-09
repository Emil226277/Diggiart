// Builder canvas'ında və "nümunə məlumatla önbax" sekməsində boundTo sahələrini
// doldurmaq üçün istifadə olunan sabit demo verilər dəsti.

export interface BoundData {
  brideName?: string;
  groomName?: string;
  weddingDate?: string;
  venueName?: string;
  venueAddress?: string;
  storyText?: string;
  [photoKey: string]: string | undefined;
}

const PLACEHOLDER_PHOTO =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><rect width="100%" height="100%" fill="#f5c8ce"/><text x="50%" y="50%" font-family="sans-serif" font-size="20" fill="#87293c" text-anchor="middle" dominant-baseline="middle">Foto</text></svg>`,
  );

export function getDemoBoundData(): BoundData {
  const photos = Object.fromEntries(
    Array.from({ length: 10 }, (_, i) => [`photo_${i + 1}`, PLACEHOLDER_PHOTO]),
  );

  return {
    brideName: "Aygün",
    groomName: "Kamran",
    weddingDate: "20 Sentyabr 2026, 18:00",
    venueName: "Bağ Toy Salonu",
    venueAddress: "Nərimanov, Bakı",
    storyText:
      "2019-cu ildə bir dost görüşündə tanış olduq və o gündən bəri ayrılmadıq. Sizi də bu xüsusi günümüzdə aramızda görmək istərdik.",
    ...photos,
  };
}

export function resolveBoundValue(
  boundTo: string | null,
  fallback: string,
  data: BoundData,
): string {
  if (!boundTo) return fallback;
  return data[boundTo] ?? fallback;
}

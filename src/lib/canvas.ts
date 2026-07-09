// Builder canvas'ının sabit tasarım genişlikleri. Elementler bu genişliklere göre
// px cinsinden konumlandırılır; gerçek ekranda ölçekleme tüketen tarafın
// sorumluluğundadır (bkz. ScaledCanvas).
export const DESKTOP_CANVAS_WIDTH = 1440;
export const MOBILE_CANVAS_WIDTH = 390;

export type DeviceView = "desktop" | "mobile";

export function getCanvasWidth(device: DeviceView) {
  return device === "mobile" ? MOBILE_CANVAS_WIDTH : DESKTOP_CANVAS_WIDTH;
}

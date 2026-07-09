import type { BuilderThemeSchema, ThemeElement } from "./builder-schema";

export interface CustomizableElementInfo {
  elementId: string;
  sectionType: string;
  elementType: ThemeElement["type"];
  label: string;
  canEditColor: boolean;
  canEditFont: boolean;
  defaultColor?: string;
  defaultFont?: string;
}

/** Admin-in customerPermissions ilə işarətlədiyi, müştərinin fərdiləşdirə biləcəyi elementləri toplayır. */
export function getCustomizableElements(
  schema: BuilderThemeSchema | null | undefined,
): CustomizableElementInfo[] {
  if (!schema) return [];

  const result: CustomizableElementInfo[] = [];

  for (const section of schema.sections) {
    for (const element of section.elements) {
      const canEditColor = Boolean(element.customerPermissions.canEditColor);
      const canEditFont = Boolean(element.customerPermissions.canEditFont);
      if (!canEditColor && !canEditFont) continue;

      result.push({
        elementId: element.id,
        sectionType: section.type,
        elementType: element.type,
        label: element.content || `${element.type} — ${section.type}`,
        canEditColor,
        canEditFont,
        defaultColor: element.style.color ?? element.style.fill ?? element.style.iconColor,
        defaultFont: element.style.fontFamily,
      });
    }
  }

  return result;
}

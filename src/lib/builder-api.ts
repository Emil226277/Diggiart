import type { BuilderThemeSchema } from "./builder-schema";

export async function saveThemeSchema(
  themeId: string,
  data: { name: string; schema: BuilderThemeSchema },
) {
  const res = await fetch(`/api/admin/themes/${themeId}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    throw new Error("Yadda saxlama uğursuz oldu");
  }
  return res.json();
}

export async function publishTheme(themeId: string) {
  const res = await fetch(`/api/admin/themes/${themeId}/publish`, {
    method: "POST",
  });
  if (!res.ok) {
    throw new Error("Dərc etmə uğursuz oldu");
  }
  return res.json();
}

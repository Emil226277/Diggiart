import { randomBytes } from "crypto";

export function generateDraftSlug() {
  return randomBytes(5).toString("hex");
}

export function slugifyNames(brideName: string, groomName: string) {
  const base = `${brideName}-${groomName}`
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

  return `${base}-${randomBytes(3).toString("hex")}`;
}

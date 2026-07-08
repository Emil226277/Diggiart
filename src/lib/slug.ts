import { randomBytes } from "crypto";
import { prisma } from "@/lib/prisma";

export function generateDraftSlug() {
  return randomBytes(5).toString("hex");
}

function slugifyBase(brideName: string, groomName: string) {
  return `${brideName}-${groomName}`
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function slugifyNames(brideName: string, groomName: string) {
  return `${slugifyBase(brideName, groomName)}-${randomBytes(3).toString("hex")}`;
}

/**
 * Gelin-damat adına dayalı bir slug üretir; çakışırsa sonuna -2, -3 ... ekler.
 */
export async function generateUniqueInvitationSlug(brideName: string, groomName: string) {
  const base = slugifyBase(brideName, groomName) || "davetiye";

  let candidate = base;
  let suffix = 2;

  // eslint-disable-next-line no-constant-condition
  while (true) {
    const existing = await prisma.invitation.findUnique({ where: { slug: candidate } });
    if (!existing) return candidate;
    candidate = `${base}-${suffix}`;
    suffix += 1;
  }
}

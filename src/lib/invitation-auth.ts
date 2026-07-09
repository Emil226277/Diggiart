import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

/**
 * Sessiyanı və dəvətnamənin sessiya sahibinə aid olduğunu doğrulayır.
 * Tapılmazsa və ya sahibi deyilsə null qaytarır.
 */
export async function requireOwnedInvitation(invitationId: string) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return { session: null, invitation: null } as const;
  }

  const invitation = await prisma.invitation.findUnique({ where: { id: invitationId } });
  if (!invitation || invitation.userId !== session.user.id) {
    return { session, invitation: null } as const;
  }

  return { session, invitation } as const;
}

import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

/**
 * Oturumu ve davetiyenin oturum sahibine ait olduğunu doğrular.
 * Bulunamazsa veya sahip değilse null döner.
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

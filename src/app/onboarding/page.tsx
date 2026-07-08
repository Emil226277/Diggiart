import { prisma } from "@/lib/prisma";
import { getFormattedPrice } from "@/lib/pricing";
import { OnboardingWizard } from "@/components/onboarding/OnboardingWizard";

export const dynamic = "force-dynamic";

export default async function OnboardingPage({
  searchParams,
}: {
  searchParams: { theme?: string; invitationId?: string };
}) {
  const themes = await prisma.theme.findMany({
    where: { status: "published" },
    select: { id: true, name: true, slug: true, thumbnailUrl: true, publishedSchema: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <main className="mx-auto min-h-screen max-w-4xl px-6 py-12">
      <OnboardingWizard
        themes={themes}
        presetThemeSlug={searchParams.theme}
        resumeInvitationId={searchParams.invitationId}
        formattedPrice={getFormattedPrice()}
      />
    </main>
  );
}

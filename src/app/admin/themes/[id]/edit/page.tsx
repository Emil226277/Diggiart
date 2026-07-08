import { notFound, redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { parseBuilderThemeSchema } from "@/lib/builder-schema";
import { BuilderApp } from "@/components/builder/BuilderApp";

export const dynamic = "force-dynamic";

export default async function ThemeEditPage({ params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.isAdmin) {
    redirect("/");
  }

  const theme = await prisma.theme.findUnique({ where: { id: params.id } });
  if (!theme) {
    notFound();
  }

  const schema = parseBuilderThemeSchema(theme.schema);

  return (
    <BuilderApp
      themeId={theme.id}
      themeName={theme.name}
      themeStatus={theme.status}
      initialSchema={schema}
    />
  );
}

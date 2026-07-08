import { prisma } from "@/lib/prisma";
import { getFormattedPrice } from "@/lib/pricing";
import { Header } from "@/components/home/Header";
import { Hero } from "@/components/home/Hero";
import { ThemeGallery } from "@/components/home/ThemeGallery";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Features } from "@/components/home/Features";
import { PricingCard } from "@/components/home/PricingCard";
import { Testimonials } from "@/components/home/Testimonials";
import { Faq } from "@/components/home/Faq";
import { Footer } from "@/components/home/Footer";

export const dynamic = "force-dynamic";

async function getPublishedThemes() {
  try {
    return await prisma.theme.findMany({
      where: { status: "published" },
      select: { id: true, name: true, slug: true, thumbnailUrl: true },
      orderBy: { createdAt: "desc" },
    });
  } catch {
    // DB henüz kurulmamış olabilir (ör. ilk build sırasında) — boş liste dön.
    return [];
  }
}

export default async function HomePage() {
  const themes = await getPublishedThemes();
  const formattedPrice = getFormattedPrice();

  return (
    <>
      <Header />
      <main>
        <Hero />
        <ThemeGallery themes={themes} />
        <HowItWorks />
        <Features />
        <PricingCard formattedPrice={formattedPrice} />
        <Testimonials />
        <Faq />
      </main>
      <Footer />
    </>
  );
}

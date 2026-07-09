import type { Metadata } from "next";
import { AuthProvider } from "@/components/providers/AuthProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Diggiart — Rəqəmsal Toy Dəvətnaməsi",
  description:
    "Zərif, rəqəmsal toy dəvətnamənizi dəqiqələr içində yaradın. Tək qiymət, tək ödəniş, limitsiz paylaşım.",
};

// Builder-də seçilə bilən bütün fontlar (bax: src/lib/fonts.ts) burada
// hərfi ad ilə yüklənir — admin/müştəri stillərində fontFamily sərbəst
// mətn kimi saxlanıldığı üçün next/font-un skoplanmış adları uyğun gəlmir.
const GOOGLE_FONTS_HREF =
  "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600&family=Playfair+Display:ital,wght@0,400;0,500;0,700;1,400&family=Great+Vibes&family=Montserrat:wght@400;500;600;700&family=Inter:wght@400;500;600;700;800&display=swap";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="az">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={GOOGLE_FONTS_HREF} />
      </head>
      <body className="min-h-screen font-sans antialiased">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}

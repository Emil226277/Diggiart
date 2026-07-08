import type { Metadata } from "next";
import { AuthProvider } from "@/components/providers/AuthProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Diggiart — Dijital Düğün Davetiyesi",
  description:
    "Zarif, dijital düğün davetiyeni dakikalar içinde oluştur. Tek fiyat, tek ödeme, sınırsız paylaşım.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr">
      <body className="min-h-screen font-sans antialiased">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}

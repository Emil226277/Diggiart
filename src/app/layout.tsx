import type { Metadata } from "next";
import { AuthProvider } from "@/components/providers/AuthProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Diggiart — Rəqəmsal Toy Dəvətnaməsi",
  description:
    "Zərif, rəqəmsal toy dəvətnamənizi dəqiqələr içində yaradın. Tək qiymət, tək ödəniş, limitsiz paylaşım.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="az">
      <body className="min-h-screen font-sans antialiased">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}

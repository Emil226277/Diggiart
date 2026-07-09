import type { ReactNode } from "react";
import Link from "next/link";
import { Logo } from "@/components/Logo";

export function AuthLayout({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer: ReactNode;
}) {
  return (
    <main className="min-h-screen bg-cream lg:grid lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-brand-800 lg:flex lg:flex-col lg:justify-between lg:p-12">
        <div className="absolute inset-0 bg-brand-gradient-dark" aria-hidden="true" />
        <div
          className="absolute inset-0 opacity-70"
          aria-hidden="true"
          style={{
            backgroundImage:
              "radial-gradient(1.5px 1.5px at 15% 25%, #fff, transparent), " +
              "radial-gradient(1px 1px at 32% 70%, #fff, transparent), " +
              "radial-gradient(1.5px 1.5px at 55% 15%, #fff, transparent), " +
              "radial-gradient(1px 1px at 70% 45%, #fff, transparent), " +
              "radial-gradient(1.5px 1.5px at 85% 80%, #fff, transparent), " +
              "radial-gradient(1px 1px at 92% 30%, #fff, transparent)",
          }}
        />
        <Link href="/" className="relative text-[2rem] text-cream">
          <Logo tone="cream" />
        </Link>
        <blockquote className="relative max-w-sm font-serif text-2xl italic leading-snug text-cream/90">
          &ldquo;Dəqiqələr içində fərdiləşdirilmiş dəvətnamənizi yaradın, qonaqlarınızla paylaşın.&rdquo;
        </blockquote>
      </div>

      <div className="flex flex-col justify-center px-6 py-12 sm:px-12 lg:px-16">
        <div className="mx-auto w-full max-w-sm">
          <Link href="/" className="mb-8 inline-block text-[1.8rem] text-brand-700 lg:hidden">
            <Logo />
          </Link>
          <h1 className="font-serif text-3xl text-ink">{title}</h1>
          <p className="mt-2 text-sm text-ink/60">{subtitle}</p>
          <div className="mt-8">{children}</div>
          <div className="mt-6 text-sm text-ink/60">{footer}</div>
        </div>
      </div>
    </main>
  );
}

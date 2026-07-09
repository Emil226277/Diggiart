import Link from "next/link";
import { Logo } from "@/components/Logo";

export function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-ink py-12 text-cream/70">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 sm:flex-row">
        <div>
          <span className="text-[1.4rem]">
            <Logo tone="cream" />
          </span>
          <p className="mt-2 text-sm">Rəqəmsal toy dəvətnamələri.</p>
        </div>
        <div className="flex gap-6 text-sm">
          <a href="#themes" className="hover:text-cream">Temalar</a>
          <a href="#how-it-works" className="hover:text-cream">Necə işləyir</a>
          <a href="#pricing" className="hover:text-cream">Qiymət</a>
          <a href="#faq" className="hover:text-cream">FAQ</a>
        </div>
        <div className="text-sm">
          <Link href="/login" className="hover:text-cream">Daxil ol</Link>
        </div>
      </div>
      <p className="mt-8 text-center text-xs text-cream/40">
        © {new Date().getFullYear()} Diggiart. Bütün hüquqlar qorunur.
      </p>
    </footer>
  );
}

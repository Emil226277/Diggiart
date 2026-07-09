import Link from "next/link";
import { Logo } from "@/components/Logo";

const navItems = [
  { href: "#themes", label: "Temalar" },
  { href: "#how-it-works", label: "Necə işləyir" },
  { href: "#pricing", label: "Qiymət" },
  { href: "#faq", label: "FAQ" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-cream/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-[1.7rem] text-brand-700" aria-label="Diggiart Baku">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-ink/70 transition hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button
            type="button"
            className="hidden text-sm font-medium text-ink/70 hover:text-ink sm:block"
            aria-label="Dil seçin"
          >
            AZ
          </button>
          <Link
            href="/login"
            className="text-sm font-medium text-ink/70 hover:text-ink"
          >
            Daxil ol
          </Link>
          <Link
            href="/register"
            className="rounded-full bg-blush-400 px-5 py-2 text-sm font-medium text-brand-900 transition hover:bg-blush-300"
          >
            Dəvətnaməni Yarat
          </Link>
        </div>
      </div>
    </header>
  );
}

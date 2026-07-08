import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-ink py-12 text-cream/70">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 sm:flex-row">
        <div>
          <span className="font-serif text-xl text-cream">Diggiart</span>
          <p className="mt-1 text-sm">Dijital düğün davetiyeleri.</p>
        </div>
        <div className="flex gap-6 text-sm">
          <a href="#themes" className="hover:text-cream">Temalar</a>
          <a href="#how-it-works" className="hover:text-cream">Nasıl çalışır</a>
          <a href="#pricing" className="hover:text-cream">Fiyat</a>
          <a href="#faq" className="hover:text-cream">SSS</a>
        </div>
        <div className="text-sm">
          <Link href="/login" className="hover:text-cream">Giriş</Link>
        </div>
      </div>
      <p className="mt-8 text-center text-xs text-cream/40">
        © {new Date().getFullYear()} Diggiart. Tüm hakları saklıdır.
      </p>
    </footer>
  );
}

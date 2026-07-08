import Link from "next/link";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-cream">
      <video
        className="absolute inset-0 h-full w-full object-cover opacity-40"
        autoPlay
        muted
        loop
        playsInline
        poster="/hero-poster.jpg"
      >
        <source src="/hero-background.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/70 to-ink" />

      <div className="relative mx-auto flex max-w-4xl flex-col items-center px-6 py-28 text-center sm:py-36">
        <span className="mb-6 inline-flex items-center rounded-full border border-brand-300/40 bg-brand-500/20 px-4 py-1 text-sm font-medium text-brand-100">
          Tek fiyat · Tek ödeme · Sınırsız paylaşım
        </span>
        <h1 className="font-serif text-4xl leading-tight sm:text-6xl">
          Düğününüzün hikayesini
          <br className="hidden sm:block" /> zarif bir davetiyeyle anlatın
        </h1>
        <p className="mt-6 max-w-xl text-lg text-cream/80">
          Dakikalar içinde kişiselleştirilmiş dijital davetiyenizi oluşturun,
          davetlilerinizle paylaşın ve RSVP&apos;leri tek yerden takip edin.
        </p>
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <Link
            href="/onboarding"
            className="rounded-full bg-brand-500 px-8 py-3.5 text-base font-medium text-white shadow-lg shadow-brand-900/30 transition hover:bg-brand-600"
          >
            Hemen Başla
          </Link>
          <a
            href="#themes"
            className="rounded-full border border-cream/30 px-8 py-3.5 text-base font-medium text-cream transition hover:bg-cream/10"
          >
            Temaları Gör
          </a>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-brand-800 text-cream">
      <div className="absolute inset-0 bg-brand-gradient-dark" aria-hidden="true" />
      <div
        className="absolute inset-0 opacity-70"
        aria-hidden="true"
        style={{
          backgroundImage:
            "radial-gradient(1.5px 1.5px at 12% 22%, #fff, transparent), " +
            "radial-gradient(1px 1px at 28% 68%, #fff, transparent), " +
            "radial-gradient(1.5px 1.5px at 46% 12%, #fff, transparent), " +
            "radial-gradient(1px 1px at 62% 40%, #fff, transparent), " +
            "radial-gradient(1.5px 1.5px at 78% 75%, #fff, transparent), " +
            "radial-gradient(1px 1px at 88% 20%, #fff, transparent), " +
            "radial-gradient(1.5px 1.5px at 95% 55%, #fff, transparent)",
        }}
      />
      <svg
        className="pointer-events-none absolute right-[8%] top-[18%] h-8 w-8 text-cream/70 sm:right-[14%]"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M15.5 3.5a8.5 8.5 0 1 0 5 15.4 7 7 0 0 1-5-15.4Z"
          fill="currentColor"
        />
      </svg>
      <svg
        className="pointer-events-none absolute left-[10%] top-[32%] h-3 w-3 text-blush-200 sm:left-[18%]"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M12 0l2.2 9.8L24 12l-9.8 2.2L12 24l-2.2-9.8L0 12l9.8-2.2Z" />
      </svg>

      <div className="relative mx-auto flex max-w-4xl flex-col items-center px-6 py-28 text-center sm:py-36">
        <span className="mb-6 inline-flex items-center rounded-full border border-cream/25 bg-cream/10 px-4 py-1 text-sm font-medium text-cream/90 backdrop-blur-sm">
          Tək qiymət · Tək ödəniş · Limitsiz paylaşım
        </span>
        <h1 className="font-serif text-4xl leading-tight text-cream sm:text-6xl">
          Toyunuzun hekayəsini
          <br className="hidden sm:block" /> zərif bir dəvətnamə ilə anladın
        </h1>
        <p className="mt-6 max-w-xl text-lg text-cream/80">
          Dəqiqələr içində fərdiləşdirilmiş rəqəmsal dəvətnamənizi yaradın,
          qonaqlarınızla paylaşın və RSVP-ləri tək yerdən izləyin.
        </p>
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <Link
            href="/onboarding"
            className="rounded-full bg-blush-400 px-8 py-3.5 text-base font-medium text-brand-900 shadow-lg shadow-brand-900/40 transition hover:bg-blush-300"
          >
            İndi Başla
          </Link>
          <a
            href="#themes"
            className="rounded-full border border-cream/30 px-8 py-3.5 text-base font-medium text-cream transition hover:bg-cream/10"
          >
            Temalara Bax
          </a>
        </div>
      </div>
    </section>
  );
}

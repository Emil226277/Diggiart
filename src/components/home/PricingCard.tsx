import Link from "next/link";

const included = [
  "Limitsiz qonaq linki",
  "Bütün temalara giriş",
  "RSVP idarəetmə paneli",
  "Foto və musiqi yükləmə",
];

export function PricingCard({ formattedPrice }: { formattedPrice: string }) {
  return (
    <section id="pricing" className="bg-brand-gradient py-24">
      <div className="mx-auto max-w-md px-6">
        <div className="rounded-3xl border border-white/60 bg-white/90 p-10 text-center shadow-xl shadow-brand-900/10 backdrop-blur-sm">
          <h2 className="font-serif text-2xl text-ink">Tək Qiymət</h2>
          <p className="mt-4 font-serif text-5xl text-brand-700">{formattedPrice}</p>
          <p className="mt-1 text-sm text-ink/50">Tək dəfəlik ödəniş, gizli haqq yoxdur</p>

          <ul className="mt-8 space-y-3 text-left">
            {included.map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm text-ink/70">
                <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-600">
                  ✓
                </span>
                {item}
              </li>
            ))}
          </ul>

          <Link
            href="/onboarding"
            className="mt-8 block w-full rounded-full bg-blush-400 px-6 py-3.5 font-medium text-brand-900 transition hover:bg-blush-300"
          >
            Dəvətnaməni Yarat
          </Link>
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";

export type GalleryTheme = {
  id: string;
  name: string;
  slug: string;
  thumbnailUrl: string | null;
};

export function ThemeGallery({ themes }: { themes: GalleryTheme[] }) {
  return (
    <section id="themes" className="mx-auto max-w-6xl px-6 py-24">
      <div className="mb-12 text-center">
        <h2 className="font-serif text-3xl text-ink sm:text-4xl">Temalar</h2>
        <p className="mx-auto mt-3 max-w-xl text-ink/60">
          Hər zövqə uyğun, diqqətlə hazırlanmış dəvətnamə temalarından birini seçin.
        </p>
      </div>

      {themes.length === 0 ? (
        <p className="text-center text-ink/50">
          Dərc olunmuş tema tapılmadı. Tezliklə burada olacaq.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {themes.map((theme) => (
            <Link
              key={theme.id}
              href={`/onboarding?theme=${theme.slug}`}
              className="group overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative aspect-[3/4] w-full bg-brand-50">
                {theme.thumbnailUrl ? (
                  <Image
                    src={theme.thumbnailUrl}
                    alt={theme.name}
                    fill
                    className="object-cover transition duration-300 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center font-serif text-xl text-brand-300">
                    {theme.name}
                  </div>
                )}
              </div>
              <div className="p-4">
                <h3 className="font-serif text-lg text-ink">{theme.name}</h3>
                <span className="mt-1 inline-block text-sm text-brand-600">
                  Bu temanı seçin →
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}

interface GalleryPhoto {
  id: string;
  url: string;
}

export function PhotoGalleryWidget({
  photos,
  layout = "grid",
}: {
  photos: GalleryPhoto[];
  layout?: "grid" | "slider" | "polaroid";
}) {
  if (photos.length === 0) return null;

  return (
    <section className="bg-cream px-6 py-16">
      <h2 className="mb-10 text-center font-serif text-2xl text-ink">Xatirələrimiz</h2>

      {layout === "slider" && (
        <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [-webkit-overflow-scrolling:touch]">
          {photos.map((photo) => (
            <div
              key={photo.id}
              className="aspect-[3/4] w-[70vw] flex-shrink-0 snap-center overflow-hidden rounded-2xl shadow-sm sm:w-72"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={photo.url} alt="" className="h-full w-full object-cover" />
            </div>
          ))}
        </div>
      )}

      {layout === "polaroid" && (
        <div className="mx-auto flex max-w-4xl flex-wrap justify-center gap-6">
          {photos.map((photo, i) => (
            <div
              key={photo.id}
              className="w-40 rotate-[var(--tilt)] bg-white p-3 pb-6 shadow-md transition hover:z-10 hover:rotate-0 hover:scale-105 sm:w-52"
              style={{ ["--tilt" as string]: `${(i % 2 === 0 ? -1 : 1) * (3 + (i % 3))}deg` }}
            >
              <div className="aspect-square overflow-hidden bg-ink/5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={photo.url} alt="" className="h-full w-full object-cover" />
              </div>
            </div>
          ))}
        </div>
      )}

      {layout === "grid" && (
        <div className="mx-auto grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-3">
          {photos.map((photo) => (
            <div key={photo.id} className="aspect-square overflow-hidden rounded-xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={photo.url} alt="" className="h-full w-full object-cover" />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

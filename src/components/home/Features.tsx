const features = [
  {
    title: "Fərdiləşdirilmiş Dizayn",
    description: "Rəng və şrift seçimləri ilə temanızı özünüzə xas edin.",
  },
  {
    title: "Foto & Video",
    description: "Hekayənizi anladan fotolarınızı və musiqinizi əlavə edin.",
  },
  {
    title: "RSVP İzləmə",
    description: "Qonaqlarınızın iştirak vəziyyətini tək paneldən idarə edin.",
  },
  {
    title: "Anında Dərc",
    description: "Ödənişdən sonra dəvətnaməniz saniyələr içində dərc olunur.",
  },
];

export function Features() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <div className="mb-14 text-center">
        <h2 className="font-serif text-3xl text-ink sm:text-4xl">Nələr daxildir</h2>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((feature, i) => (
          <div
            key={feature.title}
            className="rounded-2xl border border-ink/10 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <span className="mb-4 flex h-9 w-9 items-center justify-center rounded-full bg-blush-100 font-serif text-sm text-blush-600">
              {i + 1}
            </span>
            <h3 className="mb-2 font-serif text-lg text-ink">{feature.title}</h3>
            <p className="text-sm text-ink/60">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

const features = [
  {
    title: "Kişiselleştirilmiş Tasarım",
    description: "Renk ve font seçenekleriyle temanızı kendinize özel hale getirin.",
  },
  {
    title: "Fotoğraf & Video",
    description: "Hikayenizi anlatan fotoğraflarınızı ve müziğinizi ekleyin.",
  },
  {
    title: "RSVP Takibi",
    description: "Davetlilerinizin katılım durumunu tek panelden yönetin.",
  },
  {
    title: "Anında Yayın",
    description: "Ödeme sonrası davetiyeniz saniyeler içinde yayında.",
  },
];

export function Features() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <div className="mb-14 text-center">
        <h2 className="font-serif text-3xl text-ink sm:text-4xl">Neler dahil</h2>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((feature) => (
          <div
            key={feature.title}
            className="rounded-2xl border border-ink/10 bg-white p-6 shadow-sm"
          >
            <h3 className="mb-2 font-serif text-lg text-ink">{feature.title}</h3>
            <p className="text-sm text-ink/60">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

const steps = [
  {
    number: "01",
    title: "Temanı seç",
    description: "Beğendiğiniz davetiye temasını galeriden seçin.",
  },
  {
    number: "02",
    title: "Bilgilerini gir",
    description:
      "İsimlerinizi, tarihi, mekanı, fotoğraflarınızı ve programınızı ekleyin.",
  },
  {
    number: "03",
    title: "Yayınla ve paylaş",
    description:
      "Tek seferlik ödemeyi tamamlayın, davetiye linkinizi davetlilerinizle paylaşın.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-white py-24">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-14 text-center">
          <h2 className="font-serif text-3xl text-ink sm:text-4xl">Nasıl çalışır</h2>
        </div>
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-3">
          {steps.map((step) => (
            <div key={step.number} className="text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-brand-50 font-serif text-xl text-brand-600">
                {step.number}
              </div>
              <h3 className="mb-2 font-serif text-xl text-ink">{step.title}</h3>
              <p className="text-ink/60">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

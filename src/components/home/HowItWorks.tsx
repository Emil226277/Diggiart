const steps = [
  {
    number: "01",
    title: "Temanı seçin",
    description: "Bəyəndiyiniz dəvətnamə temasını qalereyadan seçin.",
  },
  {
    number: "02",
    title: "Məlumatlarını daxil et",
    description:
      "Adlarınızı, tarixi, məkanı, fotolarınızı və proqramınızı əlavə edin.",
  },
  {
    number: "03",
    title: "Dərc et və paylaş",
    description:
      "Tək dəfəlik ödənişi tamamlayın, dəvətnamə linkinizi qonaqlarınızla paylaşın.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-white py-24">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-14 text-center">
          <h2 className="font-serif text-3xl text-ink sm:text-4xl">Necə işləyir</h2>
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

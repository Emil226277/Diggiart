const faqs = [
  {
    q: "Ödeme sonrası davetiyem ne zaman yayınlanır?",
    a: "Stripe ödemesi onaylandığı anda davetiyeniz otomatik olarak yayınlanır ve linkiniz aktif olur.",
  },
  {
    q: "Davetiyemi yayınladıktan sonra düzenleyebilir miyim?",
    a: "Evet, dashboard üzerinden bilgilerinizi ve fotoğraflarınızı istediğiniz zaman güncelleyebilirsiniz.",
  },
  {
    q: "Kaç davetliye link gönderebilirim?",
    a: "Sınır yoktur, linkinizi dilediğiniz kadar davetliyle paylaşabilirsiniz.",
  },
  {
    q: "Ek ücret var mı?",
    a: "Hayır, tek seferlik ödeme sonrası ek bir ücret talep edilmez.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="bg-white py-24">
      <div className="mx-auto max-w-3xl px-6">
        <div className="mb-12 text-center">
          <h2 className="font-serif text-3xl text-ink sm:text-4xl">Sıkça Sorulan Sorular</h2>
        </div>
        <div className="divide-y divide-ink/10">
          {faqs.map((faq) => (
            <details key={faq.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between font-medium text-ink">
                {faq.q}
                <span className="ml-4 text-brand-500 transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm text-ink/60">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

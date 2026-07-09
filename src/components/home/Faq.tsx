const faqs = [
  {
    q: "Ödənişdən sonra dəvətnaməm nə vaxt dərc olunur?",
    a: "Stripe ödənişi təsdiqləndiyi an dəvətnaməniz avtomatik olaraq dərc olunur və linkiniz aktivləşir.",
  },
  {
    q: "Dəvətnaməmi dərc etdikdən sonra redaktə edə bilərəm?",
    a: "Bəli, dashboard üzərindən məlumatlarınızı və fotolarınızı istənilən vaxt yeniləyə bilərsiniz.",
  },
  {
    q: "Neçə qonağa link göndərə bilərəm?",
    a: "Limit yoxdur, linkinizi istədiyiniz qədər qonaqla paylaşa bilərsiniz.",
  },
  {
    q: "Əlavə haqq var mı?",
    a: "Xeyr, tək dəfəlik ödənişdən sonra heç bir əlavə haqq tələb olunmur.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="bg-white py-24">
      <div className="mx-auto max-w-3xl px-6">
        <div className="mb-12 text-center">
          <h2 className="font-serif text-3xl text-ink sm:text-4xl">Tez-tez Verilən Suallar</h2>
        </div>
        <div className="divide-y divide-ink/10">
          {faqs.map((faq) => (
            <details key={faq.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between font-medium text-ink">
                {faq.q}
                <span className="ml-4 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-blush-100 text-blush-600 transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm text-ink/60">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

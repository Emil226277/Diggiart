const testimonials = [
  {
    name: "Aygün & Kamran",
    quote:
      "Dəvətnaməmizi 20 dəqiqəyə hazırladıq, qonaqlarımız dizaynı çox bəyəndi. RSVP izləmə işimizi həqiqətən asanlaşdırdı.",
  },
  {
    name: "Günel & Murad",
    quote:
      "Tək qiymət olması və gizli haqq olmaması əladır. Foto yükləmə çox sürətli idi.",
  },
  {
    name: "Nərmin & Elvin",
    quote:
      "Mobildə də, masaüstündə də mükəmməl görünür. Mütləq tövsiyə edirəm.",
  },
];

export function Testimonials() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <div className="mb-14 text-center">
        <h2 className="font-serif text-3xl text-ink sm:text-4xl">Cütlərimiz nə deyir</h2>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        {testimonials.map((t) => (
          <figure
            key={t.name}
            className="rounded-2xl border border-ink/10 bg-white p-6 shadow-sm"
          >
            <blockquote className="text-sm text-ink/70">&ldquo;{t.quote}&rdquo;</blockquote>
            <figcaption className="mt-4 font-serif text-ink">{t.name}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

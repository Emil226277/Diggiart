const testimonials = [
  {
    name: "Elif & Kaan",
    quote:
      "Davetiyemizi 20 dakikada hazırladık, misafirlerimiz tasarımı çok beğendi. RSVP takibi işimizi gerçekten kolaylaştırdı.",
  },
  {
    name: "Zeynep & Mert",
    quote:
      "Tek fiyat olması ve gizli ücret olmaması harikaydı. Fotoğraf yükleme çok hızlıydı.",
  },
  {
    name: "Ayşe & Burak",
    quote:
      "Mobilde de masaüstünde de mükemmel görünüyor. Kesinlikle tavsiye ederim.",
  },
];

export function Testimonials() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <div className="mb-14 text-center">
        <h2 className="font-serif text-3xl text-ink sm:text-4xl">Çiftlerimiz ne diyor</h2>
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

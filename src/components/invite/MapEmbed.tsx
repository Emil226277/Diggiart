export function MapEmbed({ venueName, venueAddress }: { venueName?: string | null; venueAddress: string }) {
  const query = encodeURIComponent([venueName, venueAddress].filter(Boolean).join(", "));

  return (
    <section className="px-6 py-16 text-center">
      <h2 className="mb-2 font-serif text-2xl text-ink">Məkan</h2>
      {venueName && <p className="mb-1 text-ink/70">{venueName}</p>}
      <p className="mb-6 text-sm text-ink/50">{venueAddress}</p>
      <div className="mx-auto max-w-2xl overflow-hidden rounded-2xl border border-ink/10 shadow-sm">
        <iframe
          title="Məkanın yeri"
          src={`https://maps.google.com/maps?q=${query}&output=embed`}
          width="100%"
          height="320"
          style={{ border: 0 }}
          loading="lazy"
        />
      </div>
    </section>
  );
}

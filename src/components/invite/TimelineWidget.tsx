interface TimelineItem {
  id: string;
  time: string;
  title: string;
  description?: string | null;
}

export function TimelineWidget({ items }: { items: TimelineItem[] }) {
  if (items.length === 0) return null;

  return (
    <section className="bg-white px-6 py-16">
      <h2 className="mb-10 text-center font-serif text-2xl text-ink">Proqram</h2>
      <ol className="mx-auto max-w-xl space-y-8 border-l border-ink/15 pl-6">
        {items.map((item) => (
          <li key={item.id} className="relative">
            <span className="absolute -left-[29px] top-1 h-3 w-3 rounded-full bg-brand-500" />
            <p className="text-sm uppercase tracking-wide text-ink/50">{item.time}</p>
            <h3 className="font-serif text-xl text-ink">{item.title}</h3>
            {item.description && <p className="mt-1 text-sm text-ink/60">{item.description}</p>}
          </li>
        ))}
      </ol>
    </section>
  );
}

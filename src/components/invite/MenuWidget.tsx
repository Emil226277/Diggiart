interface MenuItem {
  id: string;
  category: string;
  name: string;
}

export function MenuWidget({ items }: { items: MenuItem[] }) {
  if (items.length === 0) return null;

  const categories = Array.from(new Set(items.map((item) => item.category)));

  return (
    <section className="bg-cream px-6 py-16 text-center">
      <h2 className="mb-10 font-serif text-2xl text-ink">Menyu</h2>
      <div className="mx-auto grid max-w-xl grid-cols-1 gap-8 sm:grid-cols-2">
        {categories.map((category) => (
          <div key={category}>
            <h3 className="mb-3 font-serif text-lg uppercase tracking-wide text-ink/50">{category}</h3>
            <ul className="space-y-1">
              {items
                .filter((item) => item.category === category)
                .map((item) => (
                  <li key={item.id} className="text-ink/80">
                    {item.name}
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

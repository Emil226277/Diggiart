import type { MenuBlockProps } from "@/types/theme";
import type { InvitationRenderData } from "../types";

export function MenuBlock({
  block,
  invitation,
}: {
  block: MenuBlockProps;
  invitation: InvitationRenderData;
}) {
  if (invitation.menuItems.length === 0) return null;

  const categories = Array.from(new Set(invitation.menuItems.map((item) => item.category)));

  return (
    <section className="mx-auto max-w-xl px-6 py-16 text-center">
      {block.props?.title && <h2 className="mb-10 font-serif text-3xl">{block.props.title}</h2>}
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
        {categories.map((category) => (
          <div key={category}>
            <h3 className="mb-3 font-serif text-lg uppercase tracking-wide opacity-70">
              {category}
            </h3>
            <ul className="space-y-1">
              {invitation.menuItems
                .filter((item) => item.category === category)
                .map((item) => (
                  <li key={item.id} className="opacity-90">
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

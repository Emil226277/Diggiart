"use client";

import {
  Heart,
  HeartHandshake,
  Gem,
  Crown,
  Sparkles,
  Flower,
  Flower2,
  Leaf,
  Sun,
  Moon,
  Feather,
  Calendar,
  CalendarHeart,
  MapPin,
  PartyPopper,
  Music,
  Camera,
  Mail,
  Phone,
  Users,
  Wine,
  Utensils,
  Cake,
  Star,
  type LucideIcon,
} from "lucide-react";

const ICON_CATEGORIES: Array<{ label: string; icons: Array<[string, LucideIcon]> }> = [
  {
    label: "Aşk & Düğün",
    icons: [
      ["Heart", Heart],
      ["HeartHandshake", HeartHandshake],
      ["Gem", Gem],
      ["Crown", Crown],
      ["Sparkles", Sparkles],
      ["Star", Star],
    ],
  },
  {
    label: "Doğa",
    icons: [
      ["Flower", Flower],
      ["Flower2", Flower2],
      ["Leaf", Leaf],
      ["Sun", Sun],
      ["Moon", Moon],
      ["Feather", Feather],
    ],
  },
  {
    label: "Etkinlik",
    icons: [
      ["Calendar", Calendar],
      ["CalendarHeart", CalendarHeart],
      ["MapPin", MapPin],
      ["PartyPopper", PartyPopper],
      ["Music", Music],
      ["Camera", Camera],
    ],
  },
  {
    label: "Diğer",
    icons: [
      ["Mail", Mail],
      ["Phone", Phone],
      ["Users", Users],
      ["Wine", Wine],
      ["Utensils", Utensils],
      ["Cake", Cake],
    ],
  },
];

export function IconPicker({
  value,
  onChange,
}: {
  value: string;
  onChange: (iconName: string) => void;
}) {
  return (
    <div className="space-y-3">
      {ICON_CATEGORIES.map((category) => (
        <div key={category.label}>
          <p className="mb-1.5 text-xs font-medium uppercase tracking-wide text-ink/40">
            {category.label}
          </p>
          <div className="grid grid-cols-6 gap-1.5">
            {category.icons.map(([name, Icon]) => (
              <button
                key={name}
                type="button"
                onClick={() => onChange(name)}
                title={name}
                className={`flex h-8 w-8 items-center justify-center rounded-md border ${
                  value === name
                    ? "border-brand-500 bg-brand-50 text-brand-600"
                    : "border-ink/10 text-ink/60 hover:bg-ink/5"
                }`}
              >
                <Icon size={16} />
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

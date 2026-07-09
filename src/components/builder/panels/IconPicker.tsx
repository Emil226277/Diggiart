"use client";

import {
  Heart,
  HeartHandshake,
  Gem,
  Crown,
  Sparkles,
  Sparkle,
  Flower,
  Flower2,
  Leaf,
  Sun,
  Moon,
  Feather,
  Calendar,
  CalendarHeart,
  CalendarDays,
  Clock,
  MapPin,
  Navigation,
  Compass,
  PartyPopper,
  Music,
  Music2,
  Camera,
  Mail,
  Phone,
  MessageCircleHeart,
  Users,
  Wine,
  Martini,
  GlassWater,
  Utensils,
  Cake,
  Star,
  Gift,
  Infinity,
  Wand2,
  Bird,
  TreePalm,
  CloudSun,
  Umbrella,
  Car,
  Plane,
  Home,
  Landmark,
  ThumbsUp,
  Ribbon,
  type LucideIcon,
} from "lucide-react";

const ICON_CATEGORIES: Array<{ label: string; icons: Array<[string, LucideIcon]> }> = [
  {
    label: "Sevgi & Toy",
    icons: [
      ["Heart", Heart],
      ["HeartHandshake", HeartHandshake],
      ["Gem", Gem],
      ["Crown", Crown],
      ["Sparkles", Sparkles],
      ["Sparkle", Sparkle],
      ["Star", Star],
      ["Infinity", Infinity],
      ["Wand2", Wand2],
      ["Ribbon", Ribbon],
      ["Gift", Gift],
      ["MessageCircleHeart", MessageCircleHeart],
    ],
  },
  {
    label: "Təbiət",
    icons: [
      ["Flower", Flower],
      ["Flower2", Flower2],
      ["Leaf", Leaf],
      ["Sun", Sun],
      ["Moon", Moon],
      ["Feather", Feather],
      ["Bird", Bird],
      ["TreePalm", TreePalm],
      ["CloudSun", CloudSun],
      ["Umbrella", Umbrella],
    ],
  },
  {
    label: "Tədbir & Zaman",
    icons: [
      ["Calendar", Calendar],
      ["CalendarHeart", CalendarHeart],
      ["CalendarDays", CalendarDays],
      ["Clock", Clock],
      ["PartyPopper", PartyPopper],
      ["Camera", Camera],
      ["Music", Music],
      ["Music2", Music2],
      ["ThumbsUp", ThumbsUp],
    ],
  },
  {
    label: "Məkan & Nəqliyyat",
    icons: [
      ["MapPin", MapPin],
      ["Navigation", Navigation],
      ["Compass", Compass],
      ["Car", Car],
      ["Plane", Plane],
      ["Home", Home],
      ["Landmark", Landmark],
    ],
  },
  {
    label: "Ziyafət",
    icons: [
      ["Wine", Wine],
      ["Martini", Martini],
      ["GlassWater", GlassWater],
      ["Utensils", Utensils],
      ["Cake", Cake],
    ],
  },
  {
    label: "Əlaqə",
    icons: [
      ["Mail", Mail],
      ["Phone", Phone],
      ["Users", Users],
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
    <div className="max-h-80 space-y-3 overflow-y-auto pr-1">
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

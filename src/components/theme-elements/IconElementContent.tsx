import * as Icons from "lucide-react";
import { Heart } from "lucide-react";
import type { ThemeElement } from "@/lib/builder-schema";

type LucideIconComponent = React.ComponentType<{ style?: React.CSSProperties; color?: string }>;

function getIconComponent(name: string): LucideIconComponent {
  const icons = Icons as unknown as Record<string, LucideIconComponent>;
  return icons[name] ?? (Heart as unknown as LucideIconComponent);
}

export function IconElementContent({ element }: { element: ThemeElement }) {
  const iconName = element.style.iconName || element.content || "Heart";
  const Icon = getIconComponent(iconName);

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Icon
        style={{ width: "100%", height: "100%" }}
        color={element.style.iconColor ?? element.style.color ?? "#c94a5c"}
      />
    </div>
  );
}

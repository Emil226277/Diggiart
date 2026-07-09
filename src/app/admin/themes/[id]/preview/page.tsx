"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { ScaledCanvas } from "@/components/ScaledCanvas";
import { parseBuilderThemeSchema, type BuilderThemeSchema } from "@/lib/builder-schema";
import { DESKTOP_CANVAS_WIDTH, type DeviceView } from "@/lib/canvas";

export default function ThemePreviewPage() {
  const params = useParams<{ id: string }>();
  const [schema, setSchema] = useState<BuilderThemeSchema | null>(null);
  const [device, setDevice] = useState<DeviceView>("desktop");

  useEffect(() => {
    const themeId = params.id;
    const cached = sessionStorage.getItem(`theme-preview-${themeId}`);

    if (cached) {
      try {
        const parsed = JSON.parse(cached);
        setSchema(parseBuilderThemeSchema(parsed.schema));
        setDevice(parsed.device === "mobile" ? "mobile" : "desktop");
        return;
      } catch {
        // sessionStorage pozulubsa API'dən təzə məlumatı çək.
      }
    }

    fetch(`/api/admin/themes/${themeId}`)
      .then((res) => res.json())
      .then((theme) => setSchema(parseBuilderThemeSchema(theme.schema)))
      .catch(() => setSchema(parseBuilderThemeSchema(null)));
  }, [params.id]);

  if (!schema) {
    return (
      <div className="flex min-h-screen items-center justify-center text-ink/50">Yüklənir...</div>
    );
  }

  return (
    <div className="min-h-screen overflow-x-auto bg-ink/10 py-8">
      <div
        className="mx-auto overflow-hidden rounded-lg shadow-xl transition-[width] duration-300"
        style={{ width: device === "mobile" ? 390 : DESKTOP_CANVAS_WIDTH, maxWidth: "100%" }}
      >
        <ScaledCanvas schema={schema} editable={false} />
      </div>
    </div>
  );
}

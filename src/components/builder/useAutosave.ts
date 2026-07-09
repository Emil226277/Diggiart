import { useEffect, useRef } from "react";
import { useBuilderStore } from "@/lib/builder-store";
import { saveThemeSchema } from "@/lib/builder-api";

const DEBOUNCE_MS = 2000;

/** Sxem və ya tema adı dəyişdikdən 2sn sonra avtomatik olaraq yadda saxlayır. */
export function useAutosave() {
  const themeId = useBuilderStore((s) => s.themeId);
  const themeName = useBuilderStore((s) => s.themeName);
  const schema = useBuilderStore((s) => s.schema);
  const dirty = useBuilderStore((s) => s.dirty);
  const markSaving = useBuilderStore((s) => s.markSaving);
  const markSaved = useBuilderStore((s) => s.markSaved);

  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!themeId || !dirty) return;

    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    timeoutRef.current = setTimeout(async () => {
      markSaving(true);
      try {
        await saveThemeSchema(themeId, { name: themeName, schema });
        markSaved();
      } catch {
        markSaving(false);
      }
    }, DEBOUNCE_MS);

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [themeId, themeName, schema, dirty]);
}

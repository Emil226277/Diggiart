"use client";

import { useState } from "react";
import Link from "next/link";
import { Redo2, Undo2, Smartphone, Monitor, Eye } from "lucide-react";
import { useBuilderStore } from "@/lib/builder-store";
import { saveThemeSchema, publishTheme } from "@/lib/builder-api";

function saveDemoSchemaToSession(themeId: string, schema: unknown, device: string) {
  try {
    sessionStorage.setItem(`theme-preview-${themeId}`, JSON.stringify({ schema, device }));
  } catch {
    // sessionStorage kullanılamıyorsa önizleme sessizce atlanır.
  }
}

export function Toolbar({ themeStatus }: { themeStatus: string }) {
  const themeId = useBuilderStore((s) => s.themeId);
  const themeName = useBuilderStore((s) => s.themeName);
  const setThemeName = useBuilderStore((s) => s.setThemeName);
  const schema = useBuilderStore((s) => s.schema);
  const device = useBuilderStore((s) => s.device);
  const setDevice = useBuilderStore((s) => s.setDevice);
  const past = useBuilderStore((s) => s.past);
  const future = useBuilderStore((s) => s.future);
  const undo = useBuilderStore((s) => s.undo);
  const redo = useBuilderStore((s) => s.redo);
  const saving = useBuilderStore((s) => s.saving);
  const dirty = useBuilderStore((s) => s.dirty);
  const markSaving = useBuilderStore((s) => s.markSaving);
  const markSaved = useBuilderStore((s) => s.markSaved);
  const publishing = useBuilderStore((s) => s.publishing);
  const markPublishing = useBuilderStore((s) => s.markPublishing);

  const [status, setStatus] = useState(themeStatus);
  const [error, setError] = useState<string | null>(null);

  async function handleSave() {
    markSaving(true);
    setError(null);
    try {
      await saveThemeSchema(themeId, { name: themeName, schema });
      markSaved();
    } catch {
      markSaving(false);
      setError("Yadda saxlanılmadı");
    }
  }

  async function handlePublish() {
    markPublishing(true);
    setError(null);
    try {
      await saveThemeSchema(themeId, { name: themeName, schema });
      markSaved();
      await publishTheme(themeId);
      setStatus("published");
    } catch {
      setError("Dərc etmə uğursuz oldu");
    } finally {
      markPublishing(false);
    }
  }

  function handlePreview() {
    saveDemoSchemaToSession(themeId, schema, device);
    window.open(`/admin/themes/${themeId}/preview`, "_blank");
  }

  return (
    <div className="flex h-16 flex-shrink-0 items-center gap-4 border-b border-ink/10 bg-white px-4">
      <Link href="/admin/themes" className="text-sm text-ink/50 hover:text-ink">
        ← Temalar
      </Link>

      <input
        value={themeName}
        onChange={(e) => setThemeName(e.target.value)}
        className="w-56 rounded-md border border-transparent px-2 py-1.5 text-sm font-medium hover:border-ink/15 focus:border-brand-500 focus:outline-none"
      />

      <span
        className={`rounded-full px-2.5 py-1 text-xs font-medium ${
          status === "published" ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700"
        }`}
      >
        {status === "published" ? "Dərc olunub" : "Qaralama"}
      </span>

      <div className="flex items-center gap-1 border-l border-ink/10 pl-4">
        <button
          type="button"
          title="Geri qaytar (Ctrl+Z)"
          onClick={undo}
          disabled={past.length === 0}
          className="rounded-md p-2 hover:bg-ink/5 disabled:opacity-30"
        >
          <Undo2 size={18} />
        </button>
        <button
          type="button"
          title="Təkrar et (Ctrl+Shift+Z)"
          onClick={redo}
          disabled={future.length === 0}
          className="rounded-md p-2 hover:bg-ink/5 disabled:opacity-30"
        >
          <Redo2 size={18} />
        </button>
      </div>

      <div className="flex items-center gap-1 rounded-full bg-ink/5 p-1">
        <button
          type="button"
          onClick={() => setDevice("desktop")}
          className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium ${
            device === "desktop" ? "bg-white shadow-sm" : "text-ink/50"
          }`}
        >
          <Monitor size={14} /> Masaüstü
        </button>
        <button
          type="button"
          onClick={() => setDevice("mobile")}
          className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium ${
            device === "mobile" ? "bg-white shadow-sm" : "text-ink/50"
          }`}
        >
          <Smartphone size={14} /> Mobil
        </button>
      </div>

      <button
        type="button"
        onClick={handlePreview}
        className="flex items-center gap-1.5 rounded-full border border-ink/15 px-4 py-2 text-sm hover:bg-ink/5"
      >
        <Eye size={16} /> Nümunə Məlumatla Önbax
      </button>

      <div className="ml-auto flex items-center gap-3">
        {error && <span className="text-xs text-brand-600">{error}</span>}
        <span className="text-xs text-ink/40">
          {saving ? "Yadda saxlanılır..." : dirty ? "Yadda saxlanılmadı" : "Yadda saxlanıldı"}
        </span>
        <button
          type="button"
          onClick={handleSave}
          disabled={saving}
          className="rounded-full border border-ink/15 px-5 py-2 text-sm font-medium hover:bg-ink/5 disabled:opacity-50"
        >
          Yadda Saxla
        </button>
        <button
          type="button"
          onClick={handlePublish}
          disabled={publishing}
          className="rounded-full bg-brand-500 px-5 py-2 text-sm font-medium text-white hover:bg-brand-600 disabled:opacity-60"
        >
          {publishing ? "Dərc olunur..." : "Dərc Et"}
        </button>
      </div>
    </div>
  );
}

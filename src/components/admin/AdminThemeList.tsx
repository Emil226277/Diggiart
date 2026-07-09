"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface AdminTheme {
  id: string;
  name: string;
  slug: string;
  status: string;
  thumbnailUrl: string | null;
}

const statusLabel: Record<string, string> = {
  draft: "Qaralama",
  published: "Dərc olunub",
  archived: "Arxivləndi",
};

export function AdminThemeList({ initialThemes }: { initialThemes: AdminTheme[] }) {
  const router = useRouter();
  const [themes, setThemes] = useState(initialThemes);
  const [newName, setNewName] = useState("");
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!newName.trim()) return;
    setCreating(true);
    setError(null);

    try {
      const res = await fetch("/api/admin/themes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: newName }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error ?? `Tema yaradıla bilmədi (${res.status})`);
      }

      const theme = await res.json();
      setNewName("");
      router.push(`/admin/themes/${theme.id}/edit`);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Tema yaradıla bilmədi");
      setCreating(false);
    }
  }

  async function toggleStatus(theme: AdminTheme) {
    const nextStatus = theme.status === "published" ? "draft" : "published";

    const res = await fetch(`/api/admin/themes/${theme.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: nextStatus }),
    });

    if (res.ok) {
      setThemes(themes.map((t) => (t.id === theme.id ? { ...t, status: nextStatus } : t)));
    }
  }

  return (
    <div>
      <form onSubmit={handleCreate} className="mb-8 flex gap-3">
        <input
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="Yeni tema adı (məs. Klassik Zəriflik)"
          className="flex-1 rounded-lg border border-ink/15 px-4 py-2.5 outline-none focus:border-brand-500"
        />
        <button
          type="submit"
          disabled={creating}
          className="rounded-full bg-brand-700 px-6 py-2.5 text-sm font-medium text-white hover:bg-brand-800 disabled:opacity-60"
        >
          {creating ? "Yaradılır..." : "+ Yeni Tema"}
        </button>
      </form>
      {error && (
        <p className="-mt-5 mb-6 rounded-lg border border-blush-200 bg-blush-50 px-3 py-2 text-sm text-blush-600">
          {error}
        </p>
      )}

      <div className="space-y-3">
        {themes.map((theme) => (
          <div
            key={theme.id}
            className="flex items-center justify-between rounded-xl border border-ink/10 bg-white p-4"
          >
            <div>
              <p className="font-medium text-ink">{theme.name}</p>
              <p className="text-sm text-ink/50">
                /{theme.slug} ·{" "}
                <span
                  className={theme.status === "published" ? "text-green-600" : "text-amber-600"}
                >
                  {statusLabel[theme.status] ?? theme.status}
                </span>
              </p>
            </div>
            <div className="flex gap-2">
              <Link
                href={`/admin/themes/${theme.id}/edit`}
                className="rounded-full bg-brand-700 px-4 py-2 text-sm text-white hover:bg-brand-800"
              >
                Redaktə Et
              </Link>
              <button
                type="button"
                onClick={() => toggleStatus(theme)}
                disabled={theme.status === "archived"}
                className="rounded-full border border-ink/15 px-4 py-2 text-sm hover:bg-ink/5 disabled:opacity-50"
              >
                {theme.status === "published" ? "Qaralamaya Al" : "Dərc Et"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

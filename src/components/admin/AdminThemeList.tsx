"use client";

import { useState } from "react";

interface AdminTheme {
  id: string;
  name: string;
  slug: string;
  status: string;
  thumbnailUrl: string | null;
}

const statusLabel: Record<string, string> = {
  draft: "Taslak",
  published: "Yayında",
  archived: "Arşivlendi",
};

export function AdminThemeList({ initialThemes }: { initialThemes: AdminTheme[] }) {
  const [themes, setThemes] = useState(initialThemes);
  const [newName, setNewName] = useState("");
  const [creating, setCreating] = useState(false);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!newName.trim()) return;
    setCreating(true);

    const res = await fetch("/api/admin/themes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: newName }),
    });

    if (res.ok) {
      const theme = await res.json();
      setThemes([theme, ...themes]);
      setNewName("");
    }
    setCreating(false);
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
          placeholder="Yeni tema adı (ör. Klasik Zarafet)"
          className="flex-1 rounded-lg border border-ink/15 px-4 py-2.5 outline-none focus:border-brand-500"
        />
        <button
          type="submit"
          disabled={creating}
          className="rounded-full bg-brand-500 px-6 py-2.5 text-sm font-medium text-white hover:bg-brand-600 disabled:opacity-60"
        >
          {creating ? "Oluşturuluyor..." : "+ Yeni Tema"}
        </button>
      </form>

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
            <button
              type="button"
              onClick={() => toggleStatus(theme)}
              disabled={theme.status === "archived"}
              className="rounded-full border border-ink/15 px-4 py-2 text-sm hover:bg-ink/5 disabled:opacity-50"
            >
              {theme.status === "published" ? "Taslağa Al" : "Yayınla"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

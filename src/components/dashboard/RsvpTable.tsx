"use client";

import { useMemo, useState } from "react";

interface RsvpRow {
  id: string;
  guestName: string;
  phone: string | null;
  attending: boolean;
  guestCount: number;
  note: string | null;
  createdAt: string | Date;
}

type Filter = "all" | "attending" | "not-attending";

function toCsv(rows: RsvpRow[]) {
  const header = ["Ad Soyad", "Telefon", "Katılım", "Kişi Sayısı", "Not", "Tarih"];
  const lines = rows.map((r) =>
    [
      r.guestName,
      r.phone ?? "",
      r.attending ? "Katılıyor" : "Katılmıyor",
      String(r.guestCount),
      (r.note ?? "").replace(/\n/g, " "),
      new Date(r.createdAt).toLocaleString("tr-TR"),
    ]
      .map((field) => `"${field.replace(/"/g, '""')}"`)
      .join(","),
  );

  return [header.join(","), ...lines].join("\n");
}

export function RsvpTable({
  rsvps,
  coupleNames,
}: {
  rsvps: RsvpRow[];
  coupleNames: string;
}) {
  const [filter, setFilter] = useState<Filter>("all");

  const filtered = useMemo(() => {
    if (filter === "attending") return rsvps.filter((r) => r.attending);
    if (filter === "not-attending") return rsvps.filter((r) => !r.attending);
    return rsvps;
  }, [rsvps, filter]);

  function handleExport() {
    const csv = toCsv(filtered);
    const blob = new Blob([`﻿${csv}`], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `rsvp-${coupleNames}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          {(
            [
              ["all", "Tümü"],
              ["attending", "Katılanlar"],
              ["not-attending", "Katılmayanlar"],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              onClick={() => setFilter(value)}
              className={`rounded-full px-4 py-1.5 text-sm ${
                filter === value ? "bg-brand-500 text-white" : "bg-ink/5 text-ink/60 hover:bg-ink/10"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={handleExport}
          className="rounded-full border border-ink/15 px-4 py-1.5 text-sm hover:bg-ink/5"
        >
          CSV İndir
        </button>
      </div>

      {filtered.length === 0 ? (
        <p className="text-ink/50">Henüz RSVP yanıtı yok.</p>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-ink/10">
          <table className="w-full text-left text-sm">
            <thead className="bg-ink/5 text-ink/60">
              <tr>
                <th className="px-4 py-3">Ad Soyad</th>
                <th className="px-4 py-3">Telefon</th>
                <th className="px-4 py-3">Katılım</th>
                <th className="px-4 py-3">Kişi</th>
                <th className="px-4 py-3">Not</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink/10">
              {filtered.map((r) => (
                <tr key={r.id}>
                  <td className="px-4 py-3">{r.guestName}</td>
                  <td className="px-4 py-3">{r.phone ?? "—"}</td>
                  <td className="px-4 py-3">
                    <span className={r.attending ? "text-green-600" : "text-brand-600"}>
                      {r.attending ? "Katılıyor" : "Katılmıyor"}
                    </span>
                  </td>
                  <td className="px-4 py-3">{r.guestCount}</td>
                  <td className="px-4 py-3">{r.note ?? "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

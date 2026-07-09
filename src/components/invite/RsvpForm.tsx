"use client";

import { useState } from "react";

export function RsvpForm({ slug }: { slug: string }) {
  const [guestName, setGuestName] = useState("");
  const [phone, setPhone] = useState("");
  const [attending, setAttending] = useState<"yes" | "no">("yes");
  const [guestCount, setGuestCount] = useState(1);
  const [note, setNote] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch(`/api/invitations/${slug}/rsvp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          guestName,
          phone,
          attending: attending === "yes",
          guestCount,
          note,
        }),
      });

      if (!res.ok) throw new Error("failed");
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <section className="px-6 py-16 text-center">
        <p className="font-serif text-2xl text-ink">Təşəkkürlər!</p>
        <p className="mt-2 text-ink/60">İştirak məlumatınız qeydə alındı.</p>
      </section>
    );
  }

  return (
    <section className="px-6 py-16">
      <div className="mx-auto max-w-md">
        <h2 className="mb-2 text-center font-serif text-2xl text-ink">İştirak Bildirişi</h2>
        <p className="mb-8 text-center text-sm text-ink/60">Zəhmət olmasa iştirakınızı bizə bildirin.</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            required
            placeholder="Ad Soyad"
            value={guestName}
            onChange={(e) => setGuestName(e.target.value)}
            className="w-full rounded-lg border border-ink/15 px-4 py-2.5 outline-none focus:border-brand-500"
          />
          <input
            type="tel"
            placeholder="Telefon (istəyə bağlı)"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full rounded-lg border border-ink/15 px-4 py-2.5 outline-none focus:border-brand-500"
          />
          <div className="flex gap-3">
            <label className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-ink/15 px-4 py-2.5">
              <input
                type="radio"
                name="attending"
                checked={attending === "yes"}
                onChange={() => setAttending("yes")}
              />
              İştirak edəcəyəm
            </label>
            <label className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-ink/15 px-4 py-2.5">
              <input
                type="radio"
                name="attending"
                checked={attending === "no"}
                onChange={() => setAttending("no")}
              />
              İştirak edə bilməyəcəyəm
            </label>
          </div>
          {attending === "yes" && (
            <div>
              <label className="mb-1 block text-sm text-ink/50">Qonaq sayı</label>
              <input
                type="number"
                min={1}
                max={10}
                value={guestCount}
                onChange={(e) => setGuestCount(Number(e.target.value))}
                className="w-full rounded-lg border border-ink/15 px-4 py-2.5 outline-none focus:border-brand-500"
              />
            </div>
          )}
          <textarea
            placeholder="Qeyd (istəyə bağlı)"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            rows={3}
            className="w-full rounded-lg border border-ink/15 px-4 py-2.5 outline-none focus:border-brand-500"
          />
          {status === "error" && (
            <p className="text-sm text-brand-600">Xəta baş verdi, yenidən cəhd edin.</p>
          )}
          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full rounded-full bg-brand-500 px-6 py-3 font-medium text-white transition hover:bg-brand-600 disabled:opacity-60"
          >
            {status === "loading" ? "Göndərilir..." : "Göndər"}
          </button>
        </form>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import type { RsvpFormBlockProps } from "@/types/theme";
import type { InvitationRenderData } from "../types";

export function RsvpFormBlock({
  block,
  invitation,
}: {
  block: RsvpFormBlockProps;
  invitation: InvitationRenderData;
}) {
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
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug: invitation.slug,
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
      <section className="mx-auto max-w-md px-6 py-16 text-center">
        <p className="font-serif text-2xl">Teşekkürler!</p>
        <p className="mt-2 opacity-80">Katılım bilginiz alındı.</p>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-md px-6 py-16">
      {block.props?.title && (
        <h2 className="mb-2 text-center font-serif text-3xl">{block.props.title}</h2>
      )}
      {block.props?.description && (
        <p className="mb-8 text-center opacity-80">{block.props.description}</p>
      )}
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          required
          placeholder="Ad Soyad"
          value={guestName}
          onChange={(e) => setGuestName(e.target.value)}
          className="w-full rounded-lg border border-current/20 bg-transparent px-4 py-2.5 outline-none"
        />
        <input
          type="tel"
          placeholder="Telefon (opsiyonel)"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="w-full rounded-lg border border-current/20 bg-transparent px-4 py-2.5 outline-none"
        />
        <div className="flex gap-3">
          <label className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-current/20 px-4 py-2.5">
            <input
              type="radio"
              name="attending"
              checked={attending === "yes"}
              onChange={() => setAttending("yes")}
            />
            Katılacağım
          </label>
          <label className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-current/20 px-4 py-2.5">
            <input
              type="radio"
              name="attending"
              checked={attending === "no"}
              onChange={() => setAttending("no")}
            />
            Katılamayacağım
          </label>
        </div>
        {attending === "yes" && (
          <div>
            <label className="mb-1 block text-sm opacity-70">Kişi sayısı</label>
            <input
              type="number"
              min={1}
              max={10}
              value={guestCount}
              onChange={(e) => setGuestCount(Number(e.target.value))}
              className="w-full rounded-lg border border-current/20 bg-transparent px-4 py-2.5 outline-none"
            />
          </div>
        )}
        <textarea
          placeholder="Not (opsiyonel)"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          rows={3}
          className="w-full rounded-lg border border-current/20 bg-transparent px-4 py-2.5 outline-none"
        />
        {status === "error" && (
          <p className="text-sm text-red-500">Bir hata oluştu, tekrar deneyin.</p>
        )}
        <button
          type="submit"
          disabled={status === "loading"}
          className="w-full rounded-full bg-current px-6 py-3 font-medium text-cream disabled:opacity-60"
        >
          {status === "loading" ? "Gönderiliyor..." : "Gönder"}
        </button>
      </form>
    </section>
  );
}

"use client";

import { useState } from "react";
import type { DraftInvitation } from "./types";

export function StepPayment({
  draft,
  formattedPrice,
}: {
  draft: DraftInvitation;
  formattedPrice: string;
}) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handlePay() {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ invitationId: draft.id }),
      });

      const data = await res.json();
      if (!res.ok || !data.url) {
        throw new Error(data.error ?? "Ödeme başlatılamadı");
      }

      window.location.href = data.url;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Bir hata oluştu");
      setLoading(false);
    }
  }

  return (
    <div className="text-center">
      <h2 className="mb-6 font-serif text-2xl text-ink">4. Öde</h2>
      <p className="mx-auto mb-8 max-w-md text-ink/60">
        Ödemeniz tamamlandığında davetiyeniz otomatik olarak yayınlanacak ve
        size özel link e-posta ile gönderilecek.
      </p>
      <p className="mb-8 font-serif text-4xl text-brand-600">{formattedPrice}</p>
      {error && <p className="mb-4 text-sm text-brand-600">{error}</p>}
      <button
        type="button"
        onClick={handlePay}
        disabled={loading}
        className="rounded-full bg-brand-500 px-10 py-3.5 font-medium text-white transition hover:bg-brand-600 disabled:opacity-60"
      >
        {loading ? "Yönlendiriliyor..." : "Stripe ile Öde"}
      </button>
    </div>
  );
}

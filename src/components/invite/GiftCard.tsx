"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";

export function GiftCard({ iban, accountHolder }: { iban: string; accountHolder?: string | null }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(iban.replace(/\s/g, ""));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <section className="px-6 py-16 text-center">
      <h2 className="mb-2 font-serif text-2xl text-ink">Hədiyyə</h2>
      <p className="mx-auto mb-6 max-w-md text-sm text-ink/60">
        Mənəvi yaxınlığınız bizim üçün kifayətdir, ancaq hədiyyə göndərmək istəsəniz:
      </p>
      <div className="mx-auto max-w-sm rounded-2xl border border-ink/10 bg-white p-6 shadow-sm">
        {accountHolder && <p className="mb-1 text-sm text-ink/50">{accountHolder}</p>}
        <p className="mb-4 font-mono text-lg text-ink">{iban}</p>
        <button
          type="button"
          onClick={handleCopy}
          className="mx-auto flex items-center gap-2 rounded-full bg-brand-500 px-5 py-2 text-sm font-medium text-white hover:bg-brand-600"
        >
          {copied ? <Check size={16} /> : <Copy size={16} />}
          {copied ? "Kopyalandı!" : "IBAN-ı Kopyala"}
        </button>
      </div>
    </section>
  );
}

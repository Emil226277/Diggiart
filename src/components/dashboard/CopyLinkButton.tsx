"use client";

import { useState } from "react";

export function CopyLinkButton({ url }: { url: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="rounded-full border border-ink/15 px-5 py-2.5 text-sm font-medium hover:bg-ink/5"
    >
      {copied ? "Kopyalandı!" : "Dəvətnamə Linkini Kopyala"}
    </button>
  );
}

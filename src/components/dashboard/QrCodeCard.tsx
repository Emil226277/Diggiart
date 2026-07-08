"use client";

import { QRCodeSVG } from "qrcode.react";

export function QrCodeCard({ url }: { url: string }) {
  return (
    <div className="flex flex-col items-center gap-2 rounded-xl border border-ink/10 bg-white p-4">
      <QRCodeSVG value={url} size={120} />
      <p className="text-center text-xs text-ink/50">Davetlileriniz bu kodu okutarak davetiyeye ulaşabilir.</p>
    </div>
  );
}

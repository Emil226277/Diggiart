"use client";

import { QRCodeSVG } from "qrcode.react";

export function QrCodeCard({ url }: { url: string }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl border border-ink/10 bg-white p-5 shadow-sm">
      <div className="rounded-xl border border-ink/10 p-3">
        <QRCodeSVG value={url} size={112} fgColor="#211f33" />
      </div>
      <p className="max-w-[160px] text-center text-xs text-ink/50">
        Qonaqlarınız bu kodu oxudaraq dəvətnaməyə çata bilər.
      </p>
    </div>
  );
}

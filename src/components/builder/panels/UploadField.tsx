"use client";

import { useRef, useState } from "react";
import { Upload } from "lucide-react";
import { useBuilderStore } from "@/lib/builder-store";
import { uploadThemeAssetToR2 } from "@/lib/upload-client";

export function UploadField({
  kind,
  value,
  onChange,
}: {
  kind: "image" | "video";
  value: string;
  onChange: (url: string) => void;
}) {
  const themeId = useBuilderStore((s) => s.themeId);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFile(file: File | undefined) {
    if (!file) return;
    setUploading(true);
    setError(null);
    try {
      const { publicUrl } = await uploadThemeAssetToR2(file, themeId);
      onChange(publicUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Yükləmə uğursuz oldu");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div>
      {value && kind === "image" && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={value} alt="" className="mb-2 h-20 w-full rounded-md object-cover" />
      )}
      {value && kind === "video" && (
        <video src={value} className="mb-2 h-20 w-full rounded-md object-cover" muted />
      )}

      <input
        ref={inputRef}
        type="file"
        accept={kind === "image" ? "image/*" : "video/*"}
        className="hidden"
        onChange={(e) => handleFile(e.target.files?.[0])}
      />
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="flex flex-1 items-center justify-center gap-1.5 rounded-md border border-ink/15 py-2 text-xs hover:bg-ink/5 disabled:opacity-50"
        >
          <Upload size={13} />
          {uploading ? "Yüklənir..." : value ? "Dəyişdir" : "Yüklə"}
        </button>
      </div>
      {error && <p className="mt-1 text-xs text-blush-600">{error}</p>}

      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="və ya URL yapışdır"
        className="mt-2 w-full rounded-md border border-ink/15 px-2 py-1.5 text-xs outline-none focus:border-brand-500"
      />
    </div>
  );
}

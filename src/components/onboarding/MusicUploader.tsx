"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { useOnboardingStore } from "@/lib/onboarding-store";
import { uploadOnboardingAssetToR2 } from "@/lib/upload-client";

export function MusicUploader() {
  const draftToken = useOnboardingStore((s) => s.draftToken);
  const musicUrl = useOnboardingStore((s) => s.musicUrl);
  const updateDetails = useOnboardingStore((s) => s.updateDetails);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFile(file: File | undefined) {
    if (!file) return;
    setUploading(true);
    setError(null);
    try {
      const { publicUrl } = await uploadOnboardingAssetToR2(file, draftToken);
      updateDetails({ musicUrl: publicUrl });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Yükləmə uğursuz oldu");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div>
      {musicUrl ? (
        <div className="flex items-center gap-3 rounded-lg border border-ink/10 p-3">
          <audio controls src={musicUrl} className="h-9 flex-1" />
          <button
            type="button"
            onClick={() => updateDetails({ musicUrl: "" })}
            className="rounded-full p-1.5 text-ink/40 hover:bg-ink/5 hover:text-blush-600"
          >
            <X size={16} />
          </button>
        </div>
      ) : (
        <input
          type="file"
          accept="audio/mpeg,audio/mp3,audio/mp4,audio/wav"
          onChange={(e) => handleFile(e.target.files?.[0])}
          disabled={uploading}
        />
      )}
      {uploading && <p className="mt-2 text-sm text-ink/50">Yüklənir...</p>}
      {error && <p className="mt-2 text-sm text-blush-600">{error}</p>}
    </div>
  );
}

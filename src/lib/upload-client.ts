export interface UploadResult {
  storageKey: string;
  publicUrl: string;
}

async function presignErrorMessage(res: Response, fallback: string) {
  const data = await res.json().catch(() => null);
  return typeof data?.error === "string" ? data.error : fallback;
}

/**
 * Presigned URL alır ve dosyayı doğrudan R2'ye yükler (sunucu üzerinden geçmez).
 */
export async function uploadFileToR2(file: File, invitationId: string): Promise<UploadResult> {
  const presignRes = await fetch("/api/upload/presign", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      fileName: file.name,
      contentType: file.type,
      invitationId,
    }),
  });

  if (!presignRes.ok) {
    throw new Error(await presignErrorMessage(presignRes, "Presigned URL alına bilmədi"));
  }

  const { uploadUrl, storageKey, publicUrl } = await presignRes.json();

  const uploadRes = await fetch(uploadUrl, {
    method: "PUT",
    headers: { "Content-Type": file.type },
    body: file,
  });

  if (!uploadRes.ok) {
    throw new Error("Fayl R2-yə yüklənə bilmədi");
  }

  return { storageKey, publicUrl };
}

/**
 * Onboarding zamanı (hələ Invitation qeydi yoxkən, qonaq kimi də)
 * presigned URL alır və faylı birbaşa R2-yə yükləyir.
 */
export async function uploadOnboardingAssetToR2(file: File, draftToken: string): Promise<UploadResult> {
  const presignRes = await fetch("/api/onboarding/upload-presign", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      fileName: file.name,
      contentType: file.type,
      draftToken,
    }),
  });

  if (!presignRes.ok) {
    throw new Error(await presignErrorMessage(presignRes, "Presigned URL alına bilmədi"));
  }

  const { uploadUrl, storageKey, publicUrl } = await presignRes.json();

  const uploadRes = await fetch(uploadUrl, {
    method: "PUT",
    headers: { "Content-Type": file.type },
    body: file,
  });

  if (!uploadRes.ok) {
    throw new Error("Fayl R2-yə yüklənə bilmədi");
  }

  return { storageKey, publicUrl };
}

/**
 * Admin tema builder-i üçün presigned URL alır və faylı birbaşa R2-yə yükləyir.
 */
export async function uploadThemeAssetToR2(file: File, themeId: string): Promise<UploadResult> {
  const presignRes = await fetch("/api/admin/upload", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      fileName: file.name,
      contentType: file.type,
      themeId,
    }),
  });

  if (!presignRes.ok) {
    throw new Error(await presignErrorMessage(presignRes, "Presigned URL alına bilmədi"));
  }

  const { uploadUrl, storageKey, publicUrl } = await presignRes.json();

  const uploadRes = await fetch(uploadUrl, {
    method: "PUT",
    headers: { "Content-Type": file.type },
    body: file,
  });

  if (!uploadRes.ok) {
    throw new Error("Fayl R2-yə yüklənə bilmədi");
  }

  return { storageKey, publicUrl };
}

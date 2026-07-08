export interface UploadResult {
  storageKey: string;
  publicUrl: string;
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
    throw new Error("Presigned URL alınamadı");
  }

  const { uploadUrl, storageKey, publicUrl } = await presignRes.json();

  const uploadRes = await fetch(uploadUrl, {
    method: "PUT",
    headers: { "Content-Type": file.type },
    body: file,
  });

  if (!uploadRes.ok) {
    throw new Error("Dosya R2'ye yüklenemedi");
  }

  return { storageKey, publicUrl };
}

/**
 * Onboarding sırasında (henüz Invitation kaydı yokken, misafir olarak da)
 * presigned URL alır ve dosyayı doğrudan R2'ye yükler.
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
    throw new Error("Presigned URL alınamadı");
  }

  const { uploadUrl, storageKey, publicUrl } = await presignRes.json();

  const uploadRes = await fetch(uploadUrl, {
    method: "PUT",
    headers: { "Content-Type": file.type },
    body: file,
  });

  if (!uploadRes.ok) {
    throw new Error("Dosya R2'ye yüklenemedi");
  }

  return { storageKey, publicUrl };
}

/**
 * Admin tema builder'ı için presigned URL alır ve dosyayı doğrudan R2'ye yükler.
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
    throw new Error("Presigned URL alınamadı");
  }

  const { uploadUrl, storageKey, publicUrl } = await presignRes.json();

  const uploadRes = await fetch(uploadUrl, {
    method: "PUT",
    headers: { "Content-Type": file.type },
    body: file,
  });

  if (!uploadRes.ok) {
    throw new Error("Dosya R2'ye yüklenemedi");
  }

  return { storageKey, publicUrl };
}

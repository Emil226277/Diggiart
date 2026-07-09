import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { z } from "zod";
import { getR2Client, getR2BucketName, getPublicUrl, isR2Configured } from "@/lib/r2";
import { ALLOWED_UPLOAD_CONTENT_TYPES, sanitizeFileName } from "@/lib/upload-shared";

// Onboarding hələ daxil olmadan (qonaq kimi) irəliləyə bildiyi üçün bu route
// kimlik doğrulaması tələb etmir. draftToken, client'da yaradılan təsadüfi
// bir UUID'dir — yalnız faylları həmin onboarding sessiyasına aid bir
// qovluqda qruplaşdırmaq üçün istifadə olunur.
const presignSchema = z.object({
  fileName: z.string().min(1),
  contentType: z.enum(ALLOWED_UPLOAD_CONTENT_TYPES),
  draftToken: z
    .string()
    .regex(/^[a-zA-Z0-9-]{8,64}$/, "Yanlış draftToken"),
});

export async function POST(request: Request) {
  if (!isR2Configured()) {
    return NextResponse.json(
      {
        error:
          "Fayl yükləmə xidməti (Cloudflare R2) konfiqurasiya olunmayıb. Administrator .env faylında R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY və R2_BUCKET_NAME dəyərlərini real Cloudflare R2 açarları ilə doldurmalıdır.",
      },
      { status: 503 },
    );
  }

  const body = await request.json();
  const parsed = presignSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Yanlış sorğu" }, { status: 400 });
  }

  const { fileName, contentType, draftToken } = parsed.data;
  const storageKey = `onboarding-drafts/${draftToken}/${randomUUID()}-${sanitizeFileName(fileName)}`;

  const client = getR2Client();
  const command = new PutObjectCommand({
    Bucket: getR2BucketName(),
    Key: storageKey,
    ContentType: contentType,
  });

  const uploadUrl = await getSignedUrl(client, command, { expiresIn: 300 });

  return NextResponse.json({
    uploadUrl,
    storageKey,
    publicUrl: getPublicUrl(storageKey),
  });
}

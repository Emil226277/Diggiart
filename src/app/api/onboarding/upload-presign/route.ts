import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { z } from "zod";
import { getR2Client, getR2BucketName, getPublicUrl } from "@/lib/r2";
import { ALLOWED_UPLOAD_CONTENT_TYPES, sanitizeFileName } from "@/lib/upload-shared";

// Onboarding henüz giriş yapılmadan (misafir) ilerleyebildiği için bu route
// kimlik doğrulaması istemez. draftToken, client'ta üretilen rastgele bir
// UUID'dir — sadece dosyaları o onboarding oturumuna özgü bir klasörde
// gruplamak için kullanılır.
const presignSchema = z.object({
  fileName: z.string().min(1),
  contentType: z.enum(ALLOWED_UPLOAD_CONTENT_TYPES),
  draftToken: z
    .string()
    .regex(/^[a-zA-Z0-9-]{8,64}$/, "Geçersiz draftToken"),
});

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = presignSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Geçersiz istek" }, { status: 400 });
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

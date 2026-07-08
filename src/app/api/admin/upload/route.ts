import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { z } from "zod";
import { requireAdminSession } from "@/lib/admin-auth";
import { getR2Client, getR2BucketName, getPublicUrl } from "@/lib/r2";
import { ALLOWED_UPLOAD_CONTENT_TYPES, sanitizeFileName } from "@/lib/upload-shared";

const presignSchema = z.object({
  fileName: z.string().min(1),
  contentType: z.enum(ALLOWED_UPLOAD_CONTENT_TYPES),
  themeId: z.string().min(1),
});

export async function POST(request: Request) {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Yetkisiz erişim" }, { status: 403 });
  }

  const body = await request.json();
  const parsed = presignSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Geçersiz istek" }, { status: 400 });
  }

  const { fileName, contentType, themeId } = parsed.data;
  const storageKey = `themes/${themeId}/${randomUUID()}-${sanitizeFileName(fileName)}`;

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

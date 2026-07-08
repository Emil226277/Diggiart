import { S3Client } from "@aws-sdk/client-s3";

function getEnv(name: string) {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required env var: ${name}`);
  }
  return value;
}

export function getR2Client() {
  const accountId = getEnv("R2_ACCOUNT_ID");

  return new S3Client({
    region: "auto",
    endpoint: `https://${accountId}.r2.cloudflarestorage.com`,
    credentials: {
      accessKeyId: getEnv("R2_ACCESS_KEY_ID"),
      secretAccessKey: getEnv("R2_SECRET_ACCESS_KEY"),
    },
  });
}

export function getR2BucketName() {
  return getEnv("R2_BUCKET_NAME");
}

export function getPublicUrl(storageKey: string) {
  const hostname = process.env.R2_PUBLIC_HOSTNAME ?? "pub-example.r2.dev";
  return `https://${hostname}/${storageKey}`;
}

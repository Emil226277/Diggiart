import { S3Client } from "@aws-sdk/client-s3";

const REQUIRED_ENV_VARS = [
  "R2_ACCOUNT_ID",
  "R2_ACCESS_KEY_ID",
  "R2_SECRET_ACCESS_KEY",
  "R2_BUCKET_NAME",
] as const;

// .env.example-dəki placeholder dəyərlər — bunlar hələ real açarla
// əvəzlənməyibsə R2 konfiqurasiya olunmamış sayılır.
const PLACEHOLDER_VALUES = new Set([
  "your_r2_account_id",
  "your_r2_access_key_id",
  "your_r2_secret_access_key",
]);

/** R2 üçün lazımi bütün env dəyişənləri real dəyərlərlə təyin olunubmu. */
export function isR2Configured() {
  return REQUIRED_ENV_VARS.every((name) => {
    const value = process.env[name];
    return Boolean(value) && !PLACEHOLDER_VALUES.has(value!);
  });
}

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

-- AlterEnum
BEGIN;
CREATE TYPE "InvitationLanguage_new" AS ENUM ('az', 'en');
ALTER TABLE "invitations" ALTER COLUMN "language" DROP DEFAULT;
ALTER TABLE "invitations" ALTER COLUMN "language" TYPE "InvitationLanguage_new" USING ("language"::text::"InvitationLanguage_new");
ALTER TYPE "InvitationLanguage" RENAME TO "InvitationLanguage_old";
ALTER TYPE "InvitationLanguage_new" RENAME TO "InvitationLanguage";
DROP TYPE "InvitationLanguage_old";
ALTER TABLE "invitations" ALTER COLUMN "language" SET DEFAULT 'az';
COMMIT;


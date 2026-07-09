-- AlterTable
ALTER TABLE "invitations" ADD COLUMN     "giftAccountHolder" TEXT,
ADD COLUMN     "giftEnabled" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "giftIban" TEXT,
ADD COLUMN     "musicUrl" TEXT;

-- CreateTable
CREATE TABLE "checkout_drafts" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "payload" JSONB NOT NULL,
    "consumedInvitationId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "checkout_drafts_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "checkout_drafts_userId_idx" ON "checkout_drafts"("userId");

-- AddForeignKey
ALTER TABLE "checkout_drafts" ADD CONSTRAINT "checkout_drafts_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

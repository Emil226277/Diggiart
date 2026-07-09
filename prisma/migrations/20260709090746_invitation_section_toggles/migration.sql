-- CreateEnum
CREATE TYPE "GalleryLayout" AS ENUM ('grid', 'slider', 'polaroid');

-- AlterTable
ALTER TABLE "invitations" ADD COLUMN     "galleryLayout" "GalleryLayout" NOT NULL DEFAULT 'grid',
ADD COLUMN     "mapEnabled" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "menuEnabled" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "timelineEnabled" BOOLEAN NOT NULL DEFAULT true;


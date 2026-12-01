/*
  Warnings:

  - Added the required column `uploadedBy` to the `Song` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Song" ADD COLUMN     "uploadedBy" TEXT NOT NULL;

-- CreateIndex
CREATE INDEX "Song_uploadedBy_idx" ON "Song" USING HASH ("uploadedBy");

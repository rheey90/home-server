/*
  Warnings:

  - You are about to drop the column `streamSecret` on the `User` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "User" DROP COLUMN "streamSecret",
ADD COLUMN     "streamId" TEXT NOT NULL DEFAULT gen_random_uuid();

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "streamSecret" TEXT NOT NULL DEFAULT gen_random_uuid();

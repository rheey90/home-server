/*
  Warnings:

  - A unique constraint covering the columns `[title,createdBy]` on the table `Playlist` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "Playlist_title_key";

-- CreateIndex
CREATE UNIQUE INDEX "Playlist_title_createdBy_key" ON "Playlist"("title", "createdBy");

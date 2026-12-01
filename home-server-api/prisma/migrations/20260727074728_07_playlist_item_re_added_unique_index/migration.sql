/*
  Warnings:

  - A unique constraint covering the columns `[playlistId,songId]` on the table `PlaylistItem` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "PlaylistItem_playlistId_songId_key" ON "PlaylistItem"("playlistId", "songId");

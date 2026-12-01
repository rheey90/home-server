export interface PlaylistItemModel {
  id: string;
  playlistId: string;
  songId: string;
  position: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface PlaylistItemWithSong extends PlaylistItemModel {
  title: string;
  artist: string;
  album: string;
  duration: number;
  directory: string;
  signedUrl: string;
}

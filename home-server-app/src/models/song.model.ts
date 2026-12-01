export interface SongModel {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: number;
  directory: string;
  uploadedBy: string;
  signedUrl: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface SongModelForPagination extends SongModel {
  page: number;
}

export interface SongModelForUpload extends SongModel {
  fileName: string;
}

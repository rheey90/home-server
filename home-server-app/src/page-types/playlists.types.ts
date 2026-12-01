import type { PaginationMeta } from '../interfaces/pagination.interface';
import type { PlaylistModel } from '../models/playlist.model';

export interface PlaylistFindManyResDto {
  message: string;
  data: PlaylistModel[];
  meta: PaginationMeta;
}

export interface PlaylistCreateReqDto {
  title: string;
  description?: string;
}

export interface PlaylistCreateResDto {
  message: string;
  data: PlaylistModel;
}

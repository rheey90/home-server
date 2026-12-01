import type {
  PlaylistItemModel,
  PlaylistItemWithSong
} from '../models/playlistItem.model';
import type { Count } from './common.types';

export interface PlaylistItemFindManyResDto {
  message: string;
  data: PlaylistItemWithSong[];
}

export interface PlaylistItemUpsertDto {
  playlistId: string;
  songId: string;
  position: number;
}

export interface PlaylistItemUpsertReqDto {
  dtos: PlaylistItemUpsertDto[];
}

export interface PlaylistItemUpsertResDto {
  message: string;
  data: PlaylistItemModel[];
}

export interface PlaylistItemFindPlaylistItemCountResDto {
  message: string;
  data: Count;
}

export interface PlaylistItemsToBeDeleted {
  id: string;
}

export interface PlaylistItemUpdateReqDto {
  deleteDtos: PlaylistItemsToBeDeleted[];
  upsertDtos: PlaylistItemUpsertDto[];
}

export interface PlaylistItemUpdateResDto {
  message: string;
  data: PlaylistItemModel[];
}

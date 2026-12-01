import type { PaginationMeta } from '../interfaces/pagination.interface';
import type { SongModel, SongModelForPagination } from '../models/song.model';

export interface UserChangePasswordReqDto {
  currentPassword: string;
  newPassword: string;
}

export interface SongFindManyForProfileResDto {
  message: string;
  data: SongModel[];
  meta: PaginationMeta;
}

export interface SongDeleteResDto {
  message: string;
  data: SongModelForPagination;
}

export interface SongDeleteMutationDto {
  id: string;
  page: number;
}

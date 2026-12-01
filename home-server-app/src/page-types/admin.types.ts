import type { PaginationMeta } from '../interfaces/pagination.interface';
import type { SongModelForPagination } from '../models/song.model';
import type {
  UserWithoutPassword,
  UserWithoutPasswordForPagination
} from '../models/user.model';

export interface AdminFindManyUsersReqDto {
  findWhere: string;
  offset: string;
  limit: string;
}

export interface AdminFindManyUsersResDto {
  message: string;
  data: UserWithoutPasswordForPagination[];
  meta: PaginationMeta;
}

export interface AdminUpdateUserReqDto {
  isActive: boolean;
  role: string;
}

export interface AdminUpdateUserResDto {
  message: string;
  data: UserWithoutPassword;
}

export interface AdminDeleteUserResDto {
  message: string;
  data: UserWithoutPasswordForPagination;
}

export interface AdminDeleteUserMutationDto {
  id: string;
  page: number;
}

export interface AdminFindManySongResDto {
  message: string;
  data: SongModelForPagination[];
  meta: PaginationMeta;
}

export interface AdminDeleteSongResDto {
  message: string;
  data: SongModelForPagination;
}

export interface AdminDeleteSongMutationDto {
  id: string;
  page: number;
}

import type { PaginationMeta } from '../interfaces/pagination.interface';
import type {
  SongModelForPagination,
  SongModelForUpload
} from '../models/song.model';
import type { SuccessFail } from './common.types';

export interface FileUploadError {
  message: string;
  fileName: string;
  storagePath: string;
}

export interface SongSearchResDto {
  message: string;
  data: SongModelForPagination[];
  meta: PaginationMeta;
}

export interface UploadCreateResDto {
  message: string;
  data: SuccessFail<SongModelForUpload, FileUploadError>;
}

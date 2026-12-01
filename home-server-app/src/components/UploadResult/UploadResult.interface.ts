import type { SongModelForUpload } from '../../models/song.model';
import type { FileUploadError } from '../../page-types/home.types';

export interface UploadResultProps {
  uploadedFiles: SongModelForUpload[];
  uploadFileErrors: FileUploadError[];
  setFiles: (files: File[]) => void;
  setIsModalOpen: () => void;
  setComponentToShowIndex: (index: number) => void;
}

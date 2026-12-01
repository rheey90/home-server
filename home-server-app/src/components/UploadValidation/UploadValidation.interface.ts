import type { SongModelForUpload } from '../../models/song.model';
import type { FileUploadError } from '../../page-types/home.types';

export interface UploadValidationProps {
  files: File[];
  setIsModalOpen: () => void;
  setComponentToShowIndex: (index: number) => void;
  setFiles: (files: File[]) => void;
  setUploadedFiles: (files: SongModelForUpload[]) => void;
  setUploadFileErrors: (errors: FileUploadError[]) => void;
}

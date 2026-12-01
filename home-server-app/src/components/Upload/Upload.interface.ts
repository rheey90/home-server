export interface FilesWithError {
  file: File;
  error: string;
}

export interface UploadProps {
  setComponentToShowIndex: (index: number) => void;
  setFiles: (files: File[]) => void;
  setIsModalOpen: () => void;
}

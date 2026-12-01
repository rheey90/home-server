export type FileUploadSuccess = {
  fileName: string;
  storagePath: string;
};

export type FileUploadError = {
  message: string;
  fileName: string;
  storagePath: string;
};

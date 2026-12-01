import { useState } from 'react';
import { BackendError } from '../interfaces/error.interface';
import { Xhr } from '../common/xhr';

function useFileUpload() {
  const [progress, setProgress] = useState<number>(0);
  const [isUploading, setIsUploading] = useState<boolean>(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const upload = async <T>(validFiles: File[]) => {
    setIsUploading(true);
    setProgress(0);
    setUploadError(null);

    const formData = new FormData();
    validFiles.forEach((file) => formData.append('files', file));

    try {
      const result = await Xhr.upload<T>('upload', formData, true, setProgress);

      return result;
    } catch (error: unknown) {
      const err = error as Error | BackendError;
      setUploadError(err.message);
      throw err;
    } finally {
      setIsUploading(false);
    }
  };

  return { upload, progress, isUploading, uploadError };
}

export default useFileUpload;

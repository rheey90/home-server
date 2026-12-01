import { useMemo, useState } from 'react';
import SmallButton from '../../UI/SmallButton/SmallButton';
import type { UploadValidationProps } from './UploadValidation.interface';
import type { BackendError } from '../../interfaces/error.interface';
import TextWithBackground from '../../UI/TextWithBackground/TextWithBackground';
import { useMutation } from '@tanstack/react-query';
import type { UploadCreateResDto } from '../../page-types/home.types';
import notify from '../../common/toast-notify';
import useFileUpload from '../../hooks/useFileUpload';

const ALLOWED_MIME_TYPES = ['audio/mpeg', 'audio/aac', 'audio/x-m4a'];
const ALLOWED_NUMBER_OF_FILE_UPLOAD = 20;
const FILE_MAX_SIZE = 1024 * 1024 * 100;
const FILE_MAX_SIZE_IN_MB = 100;

function UploadValidation({
  files,
  setIsModalOpen,
  setComponentToShowIndex,
  setFiles,
  setUploadedFiles,
  setUploadFileErrors
}: UploadValidationProps) {
  const [isDoneUploading, setIsDoneUploading] = useState<boolean>(false);

  const { upload, progress, isUploading, uploadError } = useFileUpload();

  const mutation = useMutation({
    mutationFn: (validFiles: File[]) => upload<UploadCreateResDto>(validFiles),
    onSuccess: (data: UploadCreateResDto) => {
      const uploadedFiles = data.data.success;
      const uploadFileErrors = data.data.fails;

      setUploadedFiles(uploadedFiles);
      setUploadFileErrors(uploadFileErrors);
      setIsDoneUploading(true);

      setTimeout(() => {
        setComponentToShowIndex(2);
      }, 2000);
    },
    onError: (error) => {
      notify(error.message ? error.message : 'Unknown error.');
    }
  });

  const { validFiles, fileValidationErrors, fileLengthError } = useMemo(() => {
    const validFilesArray: File[] = [];
    const fileValidationErrorsArray: string[] = [];

    try {
      if (files.length > ALLOWED_NUMBER_OF_FILE_UPLOAD) {
        throw new Error(
          `You cannot upload more than ${ALLOWED_NUMBER_OF_FILE_UPLOAD} files at once. Please upload again.`
        );
      }
      files.forEach((file) => {
        if (!ALLOWED_MIME_TYPES.includes(file.type)) {
          fileValidationErrorsArray.push(
            `${file.name} has unsupported file type.`
          );
        } else if (file.size > FILE_MAX_SIZE) {
          fileValidationErrorsArray.push(
            `${file.name} is bigger than ${FILE_MAX_SIZE_IN_MB}MB. Only files under ${FILE_MAX_SIZE_IN_MB}MB are accepted.`
          );
        } else {
          validFilesArray.push(file);
        }
      });
    } catch (error: unknown) {
      const err = error as BackendError | Error;

      return {
        validFiles: [],
        fileValidationErrors: [],
        fileLengthError: err.message
      };
    }

    return {
      validFiles: validFilesArray,
      fileValidationErrors: fileValidationErrorsArray
    };
  }, [files]);

  if (fileLengthError) {
    setTimeout(() => {
      setComponentToShowIndex(0);
    }, 3000);

    return (
      <div className="flex flex-col justify-center items-center gap-10 w-300 min-h-300">
        <p className="text-[1.5rem] text-red-500 font-semibold">
          {fileLengthError}
        </p>
      </div>
    );
  }

  function handleReupload(): void {
    setFiles([]);
    setComponentToShowIndex(0);
  }

  function handleFinishUploading(): void {
    mutation.mutate(validFiles);
  }

  return (
    <div className="flex flex-col justify-center items-center gap-10 w-300 min-h-300">
      {isUploading ? (
        <div className="flex flex-col gap-10">
          <p className="text-[2rem] text-white">Uploading...</p>
          <div className="flex items-center gap-10">
            <progress
              value={progress}
              max={100}
              className="w-82 h-4 rounded-full overflow-hidden
         [&::-webkit-progress-bar]:bg-gray-200 [&::-webkit-progress-bar]:rounded-full
         [&::-webkit-progress-value]:bg-blue-500 [&::-webkit-progress-value]:rounded-full
         [&::-moz-progress-bar]:bg-blue-500 [&::-moz-progress-bar]:rounded-full"
            />
            <p className="text-[1.5rem] text-white">{progress}%</p>
          </div>
        </div>
      ) : (
        <>
          {isDoneUploading ? (
            <>
              <p className="text-[1.5rem] text-white">Finished uploading.</p>
            </>
          ) : (
            <>
              {validFiles.length > 0 ? (
                <div className="flex flex-col gap-10">
                  <p className="text-[2rem] text-white pt-5">Valid files</p>
                  <div className="flex flex-col gap-5">
                    {validFiles.map((file, idx) => (
                      <TextWithBackground
                        key={idx}
                        text={file.name}
                        error={false}
                      />
                    ))}
                  </div>
                </div>
              ) : null}
              {fileValidationErrors.length > 0 ? (
                <div className="flex flex-col gap-10">
                  <p className="text-[2rem] text-white">Invalid files</p>
                  <div className="flex flex-col gap-5">
                    {fileValidationErrors.map((error, idx) => (
                      <TextWithBackground key={idx} text={error} error={true} />
                    ))}
                  </div>
                </div>
              ) : null}
              <div className="flex gap-10">
                <SmallButton
                  buttonText={
                    validFiles.length > 0
                      ? 'Finish uploading'
                      : 'No valid files. Go back and try uploading again.'
                  }
                  buttonType="submit"
                  disabled={validFiles.length > 0 ? false : true}
                  onClick={handleFinishUploading}
                />

                <SmallButton
                  buttonText="Re-upload"
                  buttonType="button"
                  disabled={false}
                  onClick={handleReupload}
                />
                <SmallButton
                  buttonText="Cancel"
                  buttonType="button"
                  disabled={false}
                  onClick={setIsModalOpen}
                />
              </div>
            </>
          )}
        </>
      )}
      {uploadError && <p role="alert">{uploadError}</p>}
    </div>
  );
}

export default UploadValidation;

import { useState } from 'react';
import Upload from '../Upload/Upload';
import type { UploadContainerProps } from './UploadContainer.interface';
import UploadValidation from '../UploadValidation/UploadValidation';
import type { SongModelForUpload } from '../../models/song.model';
import UploadResult from '../UploadResult/UploadResult';
import type { FileUploadError } from '../../page-types/home.types';

function UploadContainer({ setIsModalOpen }: UploadContainerProps) {
  const [componentToShowIndex, setComponentToShowIndex] = useState<number>(0);
  const [files, setFiles] = useState<File[]>([]);
  const [uploadedFiles, setUploadedFiles] = useState<SongModelForUpload[]>([]);
  const [uploadFileErrors, setUploadFileErrors] = useState<FileUploadError[]>(
    []
  );

  const components = [
    <Upload
      setComponentToShowIndex={handleComponentChange}
      setFiles={handleInputFiles}
      setIsModalOpen={setIsModalOpen}
    />,
    <UploadValidation
      files={files}
      setIsModalOpen={setIsModalOpen}
      setComponentToShowIndex={handleComponentChange}
      setFiles={handleInputFiles}
      setUploadedFiles={handleUploadedFiles}
      setUploadFileErrors={handleUploadFilesErrors}
    />,
    <UploadResult
      uploadedFiles={uploadedFiles}
      uploadFileErrors={uploadFileErrors}
      setFiles={handleInputFiles}
      setIsModalOpen={setIsModalOpen}
      setComponentToShowIndex={handleComponentChange}
    />
  ];

  function handleComponentChange(index: number): void {
    setComponentToShowIndex(index);
  }

  function handleInputFiles(files: File[]): void {
    setFiles(files);
  }

  function handleUploadedFiles(files: SongModelForUpload[]): void {
    setUploadedFiles(files);
  }

  function handleUploadFilesErrors(errors: FileUploadError[]): void {
    setUploadFileErrors(errors);
  }

  return (
    <div className="flex justify-center items-center">
      {components[componentToShowIndex]}
    </div>
  );
}

export default UploadContainer;

import { type ChangeEvent } from 'react';
import type { BackendError } from '../../interfaces/error.interface';
import notify from '../../common/toast-notify';
import type { UploadProps } from './Upload.interface';
import SmallButton from '../../UI/SmallButton/SmallButton';

function Upload({
  setComponentToShowIndex,
  setFiles,
  setIsModalOpen
}: UploadProps) {
  function handleFileChange(event: ChangeEvent<HTMLInputElement>): void {
    try {
      const files = Array.from(event.target.files ?? []);

      setFiles(files);
      setComponentToShowIndex(1);
    } catch (error: unknown) {
      const err = error as BackendError | Error;

      notify(err.message);
    }
  }

  function handleCancelPressed(): void {
    setIsModalOpen();
  }

  return (
    <div className="flex flex-col justify-center items-center min-w-150 min-h-150 gap-10">
      <div className="flex items-center gap-10">
        <label
          htmlFor="hidden-file-input"
          className="flex min-w-24 justify-center rounded-md bg-blue-500 px-3 py-2 text-[1.5rem] text-white hover:bg-blue-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
        >
          Begin uploading
        </label>
        <input
          id="hidden-file-input"
          className="hidden"
          type="file"
          multiple
          onChange={handleFileChange}
        />
        <div>
          <SmallButton
            buttonText="Cancel"
            buttonType="button"
            disabled={false}
            onClick={handleCancelPressed}
          />
        </div>
      </div>
      <div>
        <p className="text-white">{'You can upload up to 20 files at once.'}</p>
      </div>
    </div>
  );
}

export default Upload;

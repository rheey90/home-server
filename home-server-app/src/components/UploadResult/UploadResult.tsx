import SmallButton from '../../UI/SmallButton/SmallButton';
import TextWithBackground from '../../UI/TextWithBackground/TextWithBackground';
import type { UploadResultProps } from './UploadResult.interface';

function UploadResult({
  uploadedFiles,
  uploadFileErrors,
  setFiles,
  setIsModalOpen,
  setComponentToShowIndex
}: UploadResultProps) {
  function handleReupload(): void {
    setFiles([]);
    setComponentToShowIndex(0);
  }

  return (
    <div className="flex flex-col justify-center items-center gap-10 w-300 min-h-300">
      <>
        {uploadedFiles.length > 0 ? (
          <div className="flex flex-col gap-10">
            <p className="text-[2rem] text-white">Uploaded Files</p>
            <div className="flex flex-col gap-5">
              {uploadedFiles.map((file, idx) => (
                <TextWithBackground
                  key={idx}
                  text={`${file.fileName} uploaded successfully.`}
                  error={false}
                />
              ))}
            </div>
          </div>
        ) : null}
        {uploadFileErrors.length > 0 ? (
          <div className="flex flex-col gap-10 pt-5">
            <p className="text-[2rem] text-white">Uploaded Files</p>
            <div className="flex flex-col gap-5">
              {uploadFileErrors.map((error, idx) => (
                <TextWithBackground
                  key={idx}
                  text={`${error.fileName} was not uploaded. ${error.message}`}
                  error={true}
                />
              ))}
            </div>
          </div>
        ) : null}
      </>
      <div className="flex gap-10">
        <SmallButton
          buttonText="Upload more files"
          buttonType="button"
          disabled={false}
          onClick={handleReupload}
        />
        <SmallButton
          buttonText="Close"
          buttonType="button"
          disabled={false}
          onClick={setIsModalOpen}
        />
      </div>
    </div>
  );
}

export default UploadResult;

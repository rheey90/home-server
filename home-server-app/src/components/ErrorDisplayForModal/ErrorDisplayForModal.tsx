import SmallButton from '../../UI/SmallButton/SmallButton';
import type { ErrorDisplayForModalProps } from './ErrorDisplayForModal.interface';

function ErrorDisplayForModal({
  width,
  height,
  errorMessage,
  setIsModalOpen
}: ErrorDisplayForModalProps) {
  return (
    <div
      className={`flex flex-col justify-center items-center gap-10 ${width} ${height}`}
    >
      <p className="text-[1.5rem] text-white">{errorMessage}</p>
      <SmallButton
        buttonText="Close"
        buttonType="button"
        disabled={false}
        onClick={setIsModalOpen}
      />
    </div>
  );
}

export default ErrorDisplayForModal;

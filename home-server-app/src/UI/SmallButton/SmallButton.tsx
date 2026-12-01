import type { SmallButtonProps } from './SmallButton.interface';

function SmallButton({
  buttonText,
  buttonType,
  disabled,
  onClick
}: SmallButtonProps) {
  let className =
    'flex min-w-24 justify-center rounded-md bg-blue-500 px-3 py-2 text-[1.5rem] text-white hover:bg-blue-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 cursor-pointer';

  if (disabled) {
    className =
      'flex min-w-24 justify-center rounded-md bg-blue-500 px-3 py-2 text-[1.5rem] text-white cursor-not-allowed';
  }

  return onClick ? (
    <button
      className={className}
      type={buttonType}
      disabled={disabled}
      onClick={onClick}
    >
      {buttonText}
    </button>
  ) : (
    <button className={className} type={buttonType} disabled={disabled}>
      {buttonText}
    </button>
  );
}

export default SmallButton;

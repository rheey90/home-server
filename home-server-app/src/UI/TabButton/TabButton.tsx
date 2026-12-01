import type { TabButtonProps } from './TabButton.interface';

function TabButton({ buttonText, selected, onClick }: TabButtonProps) {
  const className = selected
    ? 'flex rounded-xl bg-gray-500 px-3 py-1.5 text-[2rem] text-white border border-none hover:bg-gray-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:bg-gray-400'
    : 'flex px-3 py-1.5 text-[2rem] text-white border border-none';

  return (
    <button className={className} onClick={onClick}>
      {buttonText}
    </button>
  );
}

export default TabButton;

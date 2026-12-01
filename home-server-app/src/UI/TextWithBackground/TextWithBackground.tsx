import type { TextWithBackgroundProps } from './TextWithBackground.interface';

function TextWithBackground({ text, error }: TextWithBackgroundProps) {
  const textColor = error ? 'text-red-600' : 'text-green-600';
  const backgroundColor = error ? 'bg-red-200' : 'bg-green-200';

  return (
    <div
      className={`flex items-center w-200 h-20 pl-5 border-none rounded-lg ${backgroundColor}`}
    >
      <p className={`text-[1.5rem] ${textColor}`}>{text}</p>
    </div>
  );
}

export default TextWithBackground;

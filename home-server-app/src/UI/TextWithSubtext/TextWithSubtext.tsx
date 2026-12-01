import type { TextWithSubtextProps } from './TextWithSubtext.interface';

function TextWithSubtext({ text, subtext }: TextWithSubtextProps) {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-[1.5rem] text-white">{text}</p>
      {subtext && <p className="text-[1.2rem] text-white italic">{subtext}</p>}
    </div>
  );
}

export default TextWithSubtext;

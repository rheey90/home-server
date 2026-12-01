import { Link } from '@tanstack/react-router';
import type { LinkWithSubtextProps } from './LinkWithSubtext.interface';

function LinkWithSubtext({
  linkText,
  linkProps,
  subtext
}: LinkWithSubtextProps) {
  return (
    <div className="flex flex-col gap-3">
      <Link className="text-[1.5rem] text-white cursor-pointer" {...linkProps}>
        {linkText}
      </Link>
      {subtext && <p className="text-[1.2rem] text-white italic">{subtext}</p>}
    </div>
  );
}

export default LinkWithSubtext;

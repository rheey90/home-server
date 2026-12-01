import type { LinkProps } from '@tanstack/react-router';

export interface LinkWithSubtextProps {
  linkText: string;
  linkProps: LinkProps;
  subtext?: string;
}

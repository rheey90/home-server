export interface Link {
  id: number;
  linkPageTitle: string;
  linkTo: string;
  disabled: boolean;
  onClick?: () => void;
}

export interface HeaderProps {
  links?: Link[];
}

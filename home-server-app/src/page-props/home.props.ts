import type { Link } from '../components/Header/Header.interface';

export const HOME_HEADER_LINKS: Link[] = [
  {
    id: 1,
    linkPageTitle: 'Logout',
    linkTo: '/login',
    disabled: false
  }
];

export const HOME_HEADER_ADMIN_LINK: Link = {
  id: 0,
  linkPageTitle: 'Admin',
  linkTo: '/admin',
  disabled: false
};

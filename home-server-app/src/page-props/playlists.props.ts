import type { Link } from '../components/Header/Header.interface';

export const PLAYLISTS_HEADER_LINKS: Link[] = [
  {
    id: 1,
    linkPageTitle: 'Home',
    linkTo: '/home',
    disabled: false
  },
  {
    id: 2,
    linkPageTitle: 'Logout',
    linkTo: '/login',
    disabled: false
  }
];

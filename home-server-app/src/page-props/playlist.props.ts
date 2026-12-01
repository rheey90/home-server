import type { Link } from '../components/Header/Header.interface';

export const PLAYLIST_HEADER_LINKS: Link[] = [
  {
    id: 1,
    linkPageTitle: 'Home',
    linkTo: '/home',
    disabled: false
  },
  {
    id: 2,
    linkPageTitle: 'Playlists',
    linkTo: '/playlists',
    disabled: false
  },
  {
    id: 3,
    linkPageTitle: 'Logout',
    linkTo: '/login',
    disabled: false
  }
];

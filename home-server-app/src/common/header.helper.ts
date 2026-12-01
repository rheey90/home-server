import type { Link } from '../components/Header/Header.interface';

export class HeaderHelper {
  static getHeaderLinks(role: string): Link[] {
    return role === 'ADMIN'
      ? [
          {
            id: 1,
            linkPageTitle: 'Admin',
            linkTo: '/admin',
            disabled: false
          },
          {
            id: 2,
            linkPageTitle: 'Profile',
            linkTo: '/profile',
            disabled: false
          },
          {
            id: 3,
            linkPageTitle: 'Playlists',
            linkTo: '/playlists',
            disabled: false
          },
          {
            id: 4,
            linkPageTitle: 'Logout',
            linkTo: '/login',
            disabled: false
          }
        ]
      : [
          {
            id: 1,
            linkPageTitle: 'Profile',
            linkTo: '/profile',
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
  }
}

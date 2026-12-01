import type { Link } from '../components/Header/Header.interface';
import type { TabButtonProperty } from '../UI/TabButton/TabButton.interface';

export const PROFILE_HEADER_LINKS: Link[] = [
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

export const PROFILE_TAB_BUTTONS: TabButtonProperty[] = [
  {
    id: 1,
    buttonText: 'Password'
  },
  {
    id: 2,
    buttonText: 'Songs'
  }
];

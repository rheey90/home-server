import type { JSX } from 'react';
import type { TabButtonProperty } from '../TabButton/TabButton.interface';

export interface TabContextProps {
  tabButtons: TabButtonProperty[];
  components: JSX.Element[];
}

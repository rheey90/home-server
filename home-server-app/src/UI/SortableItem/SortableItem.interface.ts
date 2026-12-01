export interface SortableItemProps {
  id: string;
  index: number;
  text: string;
  subtext?: string;
  onClick: (index: number) => void;
}

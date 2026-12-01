import type { SortableItemProps } from './SortableItem.interface';
import { useSortable } from '@dnd-kit/react/sortable';
import Xmark from '../../assets/xmark.svg';
import Divider from '../Divider/Divider';
import UpAndDownArrow from '../../assets/arrow.up.and.down.svg';

function SortableItem({
  id,
  index,
  text,
  subtext,
  onClick
}: SortableItemProps) {
  const { ref } = useSortable({ id, index });

  return (
    <div key={id} ref={ref}>
      <div className="flex justify-between items-center mb-10">
        <div className="flex items-center gap-8">
          <img className="w-8 h-8" src={UpAndDownArrow} />
          <div className="flex flex-col gap-3">
            <p className="text-[1.5rem] text-white">{text}</p>
            {subtext && (
              <p className="text-[1.2rem] text-white italic">{subtext}</p>
            )}
          </div>
        </div>
        <img className="w-8 h-8" src={Xmark} onClick={() => onClick(index)} />
      </div>
      <Divider />
    </div>
  );
}

export default SortableItem;

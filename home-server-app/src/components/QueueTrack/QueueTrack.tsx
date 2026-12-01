import { useState } from 'react';
import type { QueueTrackProps } from './QueueTrack.interface';
import format from '../../common/format';
import { EqIcon } from '../../UI/EqIcon/EqIcon';
import Play from '../../assets/play.fill.svg';
import Minus from '../../assets/minus.svg';

function QueueTrack({
  index,
  isCurrent,
  isPlaying,
  songId,
  artist,
  title,
  duration,
  queue,
  playTrackFromList,
  minusClick
}: QueueTrackProps) {
  const [isHovered, setIsHovered] = useState<boolean>(false);

  return (
    <div
      className={`w-full flex items-center gap-3 px-5 py-3 text-left border-b border-white/5 transition-colors ${isCurrent ? 'bg-white/6' : 'hover:bg-white/3'} hover:bg-white/6`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <span className="w-5 shrink-0 text-[1.5rem] tabular-nums text-white">
        {isCurrent ? <EqIcon color={'red'} isPlaying={isPlaying} /> : index + 1}
      </span>
      <div
        className="w-9 h-9 rounded shrink-0"
        style={{
          background: `linear-gradient(135deg, 'red', #1a1512)`
        }}
      />
      <div className="min-w-0 flex-1">
        <p className={`text-xl truncate text-white`}>{artist}</p>
        <p className="text-xl text-[#a89a8c] truncate">{title}</p>
      </div>
      {isHovered && (
        <img
          className="w-5 h-5"
          src={Play}
          onClick={() => playTrackFromList(songId, queue)}
        />
      )}
      <div className="flex items-center gap-3">
        <p className="text-l tabular-nums text-[#a89a8c] shrink-0">
          {format(duration)}
        </p>
        <img
          className="w-5 h-5"
          src={Minus}
          onClick={() => minusClick(songId)}
        />
      </div>
    </div>
  );
}

export default QueueTrack;

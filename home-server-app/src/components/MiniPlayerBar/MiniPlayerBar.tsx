import Play from '../../assets/play.fill.svg';
import Pause from '../../assets/pause.fill.svg';
import SkipBack from '../../assets/backward.end.fill.svg';
import SkipForward from '../../assets/forward.end.fill.svg';
import ShuffleOff from '../../assets/shuffle-off.svg';
import Shuffle from '../../assets/shuffle.svg';
import RepeatOff from '../../assets/repeat-off.svg';
import RepeatOne from '../../assets/repeat.1.svg';
import RepeatAll from '../../assets/repeat.svg';
import VolumeUp from '../../assets/speaker.wave.2.fill.svg';
import VolumeDown from '../../assets/speaker.wave.1.fill.svg';
import Mute from '../../assets/speaker.slash.fill.svg';
import List from '../../assets/list.bullet.svg';
import { usePlayer } from '../../contexts/PlayerContext/usePlayer';
import format from '../../common/format';

function MiniPlayerBar() {
  const {
    current,
    isPlaying,
    currentTime,
    togglePlay,
    next,
    prev,
    shuffle,
    setShuffle,
    repeat,
    setRepeat,
    seek,
    sliderVolume,
    muted,
    setVolume,
    toggleMute,
    duration,
    setQueueOpen
  } = usePlayer();

  if (!current) return null;

  const percentage = duration ? (currentTime / duration) * 100 : 0;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-20">
      <div
        className="h-1 w-full bg-white/5 cursor-pointer group"
        onClick={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const ratio = (e.clientX - rect.left) / rect.width;
          seek(ratio * duration);
        }}
      >
        <div
          className="h-full transition-[width] duration-300"
          style={{ width: `${percentage}%`, backgroundColor: 'red' }}
        />
      </div>
      <div className="bg-[#161210]/95 backdrop-blur-xl border-t border-white/5 px-4 py-3 flex justify-between items-center gap-4">
        <div className="min-w-0">
          <p className="text-[1.2rem] text-white">{`${current.artist} - ${current.title}`}</p>
        </div>
        <div className="flex justify-between items-center gap-8 shrink-0">
          <div className="flex gap-4">
            <button
              className={shuffle ? 'text-white' : 'text-gray-600'}
              onClick={() => setShuffle((shuffle) => !shuffle)}
            >
              <img className="w-8 h-8" src={shuffle ? Shuffle : ShuffleOff} />
            </button>
            <button className="text-white" onClick={prev}>
              <img className="w-8 h-8" src={SkipBack} />
            </button>
            <button className="text-white" onClick={togglePlay}>
              {isPlaying ? (
                <img className="w-8 h-8" src={Pause} />
              ) : (
                <img className="w-8 h-8" src={Play} />
              )}
            </button>
            <button className="text-white" onClick={next}>
              <img className="w-8 h-8" src={SkipForward} />
            </button>
            <button
              className={repeat === 'off' ? 'text-gray-600' : 'text-white'}
              onClick={() =>
                setRepeat((r) =>
                  r === 'off' ? 'all' : r === 'all' ? 'one' : 'off'
                )
              }
            >
              {repeat === 'off' ? (
                <img className="w-8 h-8" src={RepeatOff} />
              ) : repeat === 'one' ? (
                <img className="w-8 h-8" src={RepeatOne} />
              ) : (
                <img className="w-8 h-8" src={RepeatAll} />
              )}
            </button>
          </div>
          <div className="w-22">
            <p className="text-[1rem] tabular-num text-white">{`${format(currentTime)} / ${format(duration)}`}</p>
          </div>
          <div className="hidden sm:flex items-center gap-2 shrink-0 justify-end text-[#a89a8c]">
            <button
              onClick={toggleMute}
              className="shrink-0 hover:text-[#f2ece4]"
            >
              {muted || sliderVolume === 0 ? (
                <img className="w-8 h-8" src={Mute} />
              ) : sliderVolume < 0.5 ? (
                <img className="w-8 h-8" src={VolumeUp} />
              ) : (
                <img className="w-8 h-8" src={VolumeDown} />
              )}
            </button>
            <input
              className="w-20 accent-[#ffffff] cursor-pointer"
              type="range"
              min={0}
              max={1}
              step={0.1}
              value={muted ? 0 : sliderVolume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              aria-label="Volume"
            />
          </div>
          <div>
            <img
              className="w-8 h-8"
              src={List}
              onClick={() => setQueueOpen(true)}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default MiniPlayerBar;

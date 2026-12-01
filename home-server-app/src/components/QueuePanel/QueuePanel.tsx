import { usePlayer } from '../../contexts/PlayerContext/usePlayer';
import Xmark from '../../assets/xmark.svg';
import type { PlaylistItemWithSong } from '../../models/playlistItem.model';
import type { SongModel } from '../../models/song.model';
import QueueTrack from '../QueueTrack/QueueTrack';

function QueuePanel() {
  const {
    queue,
    index,
    isPlaying,
    playTrackFromList,
    queueOpen,
    setQueue,
    setQueueOpen
  } = usePlayer();

  function handleMinusClick(trackId: string): void {
    const filteredQueue = queue.filter((song) => trackId !== song.id) as
      | SongModel[]
      | PlaylistItemWithSong[];

    setQueue(filteredQueue);
  }

  return (
    <>
      {queueOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/40"
          onClick={() => setQueueOpen(false)}
        />
      )}
      <aside
        className={`fixed top-0 right-0 z-40 h-full w-full sm:w-140 bg-[#161210] border-l border-white/10
          flex flex-col transition-transform duration-300 ease-out
          ${queueOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/5 shrink-0">
          <h2 className="text-[2rem] text-white">Queue</h2>
          <button
            className="text-white"
            onClick={() => setQueueOpen(false)}
            aria-label="Close queue"
          >
            <img className="w-6 h-6" src={Xmark} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto pb-24">
          {queue.length === 0 ? (
            <p className="px-5 py-6 text-sm text-white">Queue is empty</p>
          ) : (
            queue.map((song, idx) => {
              const isCurrent = idx === index;

              return (
                <QueueTrack
                  key={song.id}
                  index={idx}
                  isCurrent={isCurrent}
                  isPlaying={isPlaying}
                  songId={song.id}
                  artist={song.artist}
                  title={song.title}
                  duration={song.duration}
                  queue={queue}
                  playTrackFromList={playTrackFromList}
                  minusClick={handleMinusClick}
                />
              );
            })
          )}
        </div>
      </aside>
    </>
  );
}

export default QueuePanel;

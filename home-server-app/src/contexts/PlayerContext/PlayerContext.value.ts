import type { PlaylistItemWithSong } from '../../models/playlistItem.model';
import type { SongModel } from '../../models/song.model';

export interface PlayerContextValue {
  streamId: string;
  queue: SongModel[] | PlaylistItemWithSong[];
  queueOpen: boolean;
  current: SongModel | PlaylistItemWithSong | null;
  index: number;
  isPlaying: boolean;
  currentTime: number;
  shuffle: boolean;
  repeat: 'off' | 'one' | 'all';
  volume: number;
  sliderVolume: number;
  muted: boolean;
  duration: number;
  playTrackFromList: (
    trackId: string,
    list: SongModel[] | PlaylistItemWithSong[]
  ) => void;
  togglePlay: () => void;
  toggleShuffle: () => void;
  next: () => void;
  prev: () => void;
  seek: (time: number) => void;
  setQueue: (queue: SongModel[] | PlaylistItemWithSong[]) => void;
  setQueueOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setStreamId: (streamId: string) => void;
  setShuffle: React.Dispatch<React.SetStateAction<boolean>>;
  setRepeat: React.Dispatch<React.SetStateAction<'off' | 'one' | 'all'>>;
  setVolume: (value: number) => void;
  toggleMute: () => void;
}

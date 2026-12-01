import type { PlaylistItemWithSong } from '../../models/playlistItem.model';
import type { SongModel } from '../../models/song.model';

export interface QueueTrackProps {
  index: number;
  isCurrent: boolean;
  isPlaying: boolean;
  songId: string;
  artist: string;
  title: string;
  duration: number;
  queue: SongModel[] | PlaylistItemWithSong[];
  playTrackFromList: (
    trackId: string,
    list: SongModel[] | PlaylistItemWithSong[]
  ) => void;
  minusClick: (trackId: string) => void;
}

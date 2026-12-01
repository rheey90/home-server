import type { PlaylistItemWithSong } from '../../models/playlistItem.model';

export interface EditPlaylistProps {
  playlistId: string;
  playlistItems: PlaylistItemWithSong[];
  setIsEditingMode: () => void;
}

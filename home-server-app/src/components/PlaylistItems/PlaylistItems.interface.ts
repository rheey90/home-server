import type { PlaylistItemWithSong } from '../../models/playlistItem.model';

export interface PlaylistItemsProps {
  playlistId: string;
  playlistItems: PlaylistItemWithSong[];
  setIsEditingMode: () => void;
}

import type { PlaylistItemWithSong } from '../models/playlistItem.model';
import type { SongModel } from '../models/song.model';

function shuffleQueue(
  queue: SongModel[] | PlaylistItemWithSong[]
): SongModel[] | PlaylistItemWithSong[] {
  const output = [...queue] as SongModel[] | PlaylistItemWithSong[];

  for (let i = output.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [output[i], output[j]] = [output[j], output[i]];
  }

  return output;
}

export default shuffleQueue;

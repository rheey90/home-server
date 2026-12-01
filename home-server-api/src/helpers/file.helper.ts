import { opendir } from 'fs/promises';

export class FileHelper {
  static extractArtistAndAlbumFromDirectory(directory: string): {
    artist: string;
    album: string;
  } {
    const split = directory.split('/');

    return {
      artist: split[split.length - 3],
      album: split[split.length - 2]
    };
  }

  static async isDirectoryEmpty(path: string): Promise<boolean> {
    try {
      const directory = await opendir(path);

      const entry = await directory.read();

      await directory.close();

      return entry === null;
    } catch (error) {
      return false;
    }
  }
}

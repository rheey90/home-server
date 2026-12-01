import { DatabaseError } from 'pg';

const CONSTRAINT_MESSAGE: Record<string, string> = {
  User_username_key: 'Username is already being used.',
  Song_directory_key: 'The song is already uploaded.',
  Song_title_artist_album_key: 'The song is already uploaded',
  Playlist_title_createdBy_key:
    'You already created the playlist with the same title.'
};

export class DatabaseErrorHelper {
  static createMessage(exception: DatabaseError): {
    statusCode: number;
    clientMessage: string;
  } {
    switch (exception.code) {
      case '23505':
        return {
          statusCode: 409,
          clientMessage:
            CONSTRAINT_MESSAGE[exception.constraint ?? ''] ??
            'This record already exists.'
        };
      case '23503':
        return {
          statusCode: 409,
          clientMessage:
            'The operation references a record that does not exist or is still in use.'
        };
      case '22P02':
        return { statusCode: 400, clientMessage: 'Invalid input.' };
      default:
        return { statusCode: 500, clientMessage: 'Internal server error' };
    }
  }
}

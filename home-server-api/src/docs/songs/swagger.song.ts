import { SongDeleteResDto } from '../../api/song/dtos/song.delete.dto';
import { SongFindManyForProfileResDto } from '../../api/song/dtos/song.find-many-for-profile.dto';
import { SongSearchResDto } from '../../api/song/dtos/song.search.dto';
import { SwaggerSuccess } from '../swagger.success';

export class SwaggerSong {
  static Search = {
    Operation: {
      description: 'Search song data.'
    },
    OkResponse: {
      description: SwaggerSuccess.OkResponse.description,
      type: SongSearchResDto
    },
    Success: 'Searched song data.'
  };

  static FindManyForProfile = {
    Operation: {
      description: 'Find many song data for profile.'
    },
    OkResponse: {
      description: SwaggerSuccess.OkResponse.description,
      type: SongFindManyForProfileResDto
    },
    Success: 'Found many song data for profile.'
  };

  static Delete = {
    Operation: {
      description: 'Delete song data.'
    },
    OkResponse: {
      description: SwaggerSuccess.OkResponse.description,
      type: SongDeleteResDto
    },
    Success: 'Deleted song data.'
  };
}

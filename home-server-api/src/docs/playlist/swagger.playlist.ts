import {
  PlaylistCreateReqDto,
  PlaylistCreateResDto
} from '../../api/playlist/dtos/playlist.create.dto';
import { PlaylistFindManyResDto } from '../../api/playlist/dtos/playlist.find-many.dto';
import {
  PlaylistUpdateReqDto,
  PlaylistUpdateResDto
} from '../../api/playlist/dtos/playlist.update.dto';
import { BaseResDto } from '../../common/base.res.dto';
import { SwaggerSuccess } from '../swagger.success';

export class SwaggerPlaylist {
  static FindMany = {
    Operation: {
      description: 'Find many playlists.'
    },
    OkResponse: {
      description: SwaggerSuccess.OkResponse.description,
      type: PlaylistFindManyResDto
    },
    Success: 'Found many playlists.'
  };

  static Create = {
    Operation: {
      description: 'Create playlist.'
    },
    Body: {
      type: PlaylistCreateReqDto
    },
    CreatedResponse: {
      description: SwaggerSuccess.CreatedResponse.description,
      type: PlaylistCreateResDto
    },
    Success: 'Created playlist.'
  };

  static Update = {
    Operation: {
      description: 'Update playlist.'
    },
    Body: {
      type: PlaylistUpdateReqDto
    },
    OkResponse: {
      description: SwaggerSuccess.OkResponse.description,
      type: PlaylistUpdateResDto
    },
    Success: 'Updated playlist.'
  };

  static Delete = {
    Operation: {
      description: 'Delete playlist.'
    },
    OkResponse: {
      description: SwaggerSuccess.OkResponse.description,
      type: BaseResDto
    },
    Success: 'Deleted playlist.'
  };
}

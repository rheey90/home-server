import { PlaylistItemFindManyResDto } from '../../api/playlist-item/dtos/playlist-item.find-many.dto';
import { PlaylistItemFindPlaylistItemCountResDto } from '../../api/playlist-item/dtos/playlist-item.find-playlist-item-count.dto';
import {
  PlaylistItemUpdateReqDto,
  PlaylistItemUpdateResDto
} from '../../api/playlist-item/dtos/playlist-item.update.dto';
import {
  PlaylistItemUpsertReqDto,
  PlaylistItemUpsertResDto
} from '../../api/playlist-item/dtos/playlist-item.upsert.dto';
import { SwaggerSuccess } from '../swagger.success';

export class SwaggerPlaylistItem {
  static FindMany = {
    Operation: {
      description: 'Find many playlist items.'
    },
    OkResponse: {
      description: SwaggerSuccess.OkResponse.description,
      type: PlaylistItemFindManyResDto
    },
    Success: 'Found many playlist items.'
  };

  static FindPlaylistItemCount = {
    Operation: {
      description: 'Find count for a given playlist id.'
    },
    OkResponse: {
      description: SwaggerSuccess.OkResponse.description,
      type: PlaylistItemFindPlaylistItemCountResDto
    },
    Success: 'Found count for a given playlist id.'
  };

  static Upsert = {
    Operation: {
      description: 'Upsert playlist items.'
    },
    Body: {
      type: PlaylistItemUpsertReqDto
    },
    CreatedResponse: {
      description: SwaggerSuccess.CreatedResponse.description,
      type: PlaylistItemUpsertResDto
    },
    Success: 'Upserted playlist items.'
  };

  static Update = {
    Operation: {
      description: 'Update playlist items.'
    },
    Body: {
      type: PlaylistItemUpdateReqDto
    },
    OkResponse: {
      description: SwaggerSuccess.OkResponse.description,
      type: PlaylistItemUpdateResDto
    },
    Success: 'Updated playlist items.'
  };
}

import { AdminDeleteSongResDto } from '../../api/admin/dtos/admin.delete-song.dto';
import { AdminDeleteUserResDto } from '../../api/admin/dtos/admin.delete-user.dto';
import { AdminFindManySongsResDto } from '../../api/admin/dtos/admin.find-many-songs.dto';
import { AdminFindManyUsersResDto } from '../../api/admin/dtos/admin.find-many-users.dto';
import { AdminFindSongCountResDto } from '../../api/admin/dtos/admin.find-song-count.dto';
import { AdminFindUserCountResDto } from '../../api/admin/dtos/admin.find-user-count.dto';
import {
  AdminUpdateUserReqDto,
  AdminUpdateUserResDto
} from '../../api/admin/dtos/admin.update-user.dto';
import { SwaggerSuccess } from '../swagger.success';

export class SwaggerAdmin {
  static FindManyUsers = {
    Operation: {
      description: '[ADMIN] Find many user data.'
    },
    OkResponse: {
      description: SwaggerSuccess.OkResponse.description,
      type: AdminFindManyUsersResDto
    },
    Success: 'Found many user data.'
  };

  static FindManySongs = {
    Operation: {
      description: '[ADMIN] Find many song data.'
    },
    OkResponse: {
      description: SwaggerSuccess.OkResponse.description,
      type: AdminFindManySongsResDto
    },
    Success: 'Found many song data.'
  };

  static FindUserCount = {
    Operation: {
      description: '[ADMIN] Find user count.'
    },
    OkResponse: {
      description: SwaggerSuccess.OkResponse.description,
      type: AdminFindUserCountResDto
    },
    Success: 'Found user count.'
  };

  static FindSongCount = {
    Operation: {
      description: '[ADMIN] Find song count.'
    },
    OkResponse: {
      description: SwaggerSuccess.OkResponse.description,
      type: AdminFindSongCountResDto
    },
    Success: 'Found song count.'
  };

  static UpdateUser = {
    Operation: {
      description: '[ADMIN] Update user.'
    },
    Body: {
      type: AdminUpdateUserReqDto
    },
    OkResponse: {
      description: SwaggerSuccess.OkResponse.description,
      type: AdminUpdateUserResDto
    },
    Success: 'Updated user.'
  };

  static DeleteUser = {
    Operation: {
      description: '[ADMIN] Delete user.'
    },
    OkResponse: {
      description: SwaggerSuccess.OkResponse.description,
      type: AdminDeleteUserResDto
    },
    Success: 'Deleted user.'
  };

  static DeleteSong = {
    Operation: {
      description: '[ADMIN] Delete song.'
    },
    OkResponse: {
      description: SwaggerSuccess.OkResponse.description,
      type: AdminDeleteSongResDto
    },
    Success: 'Deleted song.'
  };
}

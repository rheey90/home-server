import { ApiProperty } from '@nestjs/swagger';
import {
  PlaylistItemsToBeDeleted,
  PlaylistItemUpsertDto
} from '../types/playlist-item.types';
import { BaseResDto } from '../../../common/base.res.dto';
import { PlaylistItemModel } from '../model/playlist-item.model';
import { IsArray } from 'class-validator';
import { ValidatorHelper } from '../../../helpers/validator.helper';

export class PlaylistItemUpdateReqDto {
  @ApiProperty({
    description: 'IDs of playlist items to be deleted.',
    type: [PlaylistItemsToBeDeleted]
  })
  @IsArray({ message: ValidatorHelper.createIsArrayErrorMessage('IDs') })
  deleteDtos: PlaylistItemsToBeDeleted[];

  @ApiProperty({
    description: 'Upsert playlist items.',
    type: [PlaylistItemUpsertDto]
  })
  upsertDtos: PlaylistItemUpsertDto[];
}

export class PlaylistItemUpdateResDto extends BaseResDto {
  @ApiProperty({
    description: 'Upserted playlist items after deleting.',
    type: [PlaylistItemModel]
  })
  data: PlaylistItemModel[];
}

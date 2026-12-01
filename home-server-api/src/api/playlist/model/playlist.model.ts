import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsDate,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID
} from 'class-validator';
import { ValidatorHelper } from '../../../helpers/validator.helper';

export class PlaylistModel {
  @ApiProperty({ description: 'ID', type: String })
  @IsUUID('all', { message: ValidatorHelper.createIsUUIDErrorMessage('ID') })
  @IsNotEmpty({ message: ValidatorHelper.createIsNotEmptyErrorMessage('ID') })
  id: string;

  @ApiProperty({ description: 'Title', type: String })
  @IsString({ message: ValidatorHelper.createIsStringErrorMessage('Title') })
  @IsNotEmpty({
    message: ValidatorHelper.createIsNotEmptyErrorMessage('Title')
  })
  title: string;

  @ApiPropertyOptional({ description: 'Description', type: String })
  @IsOptional()
  @IsString({
    message: ValidatorHelper.createIsStringErrorMessage('Description')
  })
  description?: string;

  @ApiProperty({ description: 'Created by', type: String })
  @IsString({
    message: ValidatorHelper.createIsStringErrorMessage('Created by')
  })
  @IsNotEmpty({
    message: ValidatorHelper.createIsNotEmptyErrorMessage('Created by')
  })
  createdBy: string;

  @ApiProperty({ description: 'Created at', type: Date })
  @IsDate({ message: ValidatorHelper.createIsDateErrorMessage('Created at') })
  createdAt: Date;

  @ApiProperty({ description: 'Updated at', type: Date })
  @IsDate({ message: ValidatorHelper.createIsDateErrorMessage('Updated at') })
  updatedAt: Date;
}

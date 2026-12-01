import { ApiProperty } from '@nestjs/swagger';

export class ExceptionDto {
  @ApiProperty({ description: 'Exception message' })
  message: string;

  @ApiProperty({ description: 'Status code' })
  statusCode: number;

  @ApiProperty({ description: 'Time stamp' })
  timeStamp: string;

  @ApiProperty({ description: 'Path' })
  path: string;
}

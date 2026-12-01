import { ApiProperty } from '@nestjs/swagger';

export class BaseResDto {
  @ApiProperty({ description: 'Message', type: String })
  message: string;
}

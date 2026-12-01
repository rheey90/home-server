import { ApiProperty } from '@nestjs/swagger';

export class SuccessFail<T, U> {
  @ApiProperty({ description: 'Data processed successully.', type: Array<T> })
  success: T[];

  @ApiProperty({ description: 'Data errors.', type: Array<U> })
  fails: U[];
}

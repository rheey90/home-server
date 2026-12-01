import { ApiProperty } from '@nestjs/swagger';
import { QueryResult } from 'kysely';
import { Role } from '../../../kysely/types/types';
import { BaseResDto } from '../../../common/base.res.dto';

export class UserFindRolesResDto extends BaseResDto {
  @ApiProperty({
    description: 'Roles',
    type: 'object',
    properties: {
      rows: {
        type: 'array',
        items: { type: 'object', items: { type: 'string' } }
      }
    }
  })
  data: QueryResult<Role[]>;
}

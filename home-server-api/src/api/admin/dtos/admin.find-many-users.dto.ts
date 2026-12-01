import { ApiProperty } from '@nestjs/swagger';
import { BaseResDto } from '../../../common/base.res.dto';
import { UserWithoutPassword } from '../../user/types/user.types';
import { PaginationMeta } from '../../../common/pagination.dto';
import { FindManyReqDto } from '../../../common/find-many.dto';

export class AdminFindManyUsersReqDto extends FindManyReqDto<'User'> {}

export class AdminFindManyUsersResDto extends BaseResDto {
  @ApiProperty({ description: 'Users', type: [UserWithoutPassword] })
  data: UserWithoutPassword[];

  @ApiProperty({ description: 'Pagination meta', type: PaginationMeta })
  meta: PaginationMeta;
}

import { Inject, Injectable } from '@nestjs/common';
import { Kysely, SelectExpression, sql } from 'kysely';
import { DB, Role } from '../../kysely/types/types';
import { Count, FindWhere } from '../../kysely/types/common.classes';
import { InsertObject } from 'kysely';
import { UpdateObject } from 'kysely';
import { UserModel } from './model/user.model';
import { QueryResult } from 'kysely';
import { FindManyReqDto, FindManyResDto } from '../../common/find-many.dto';
import { UserWithoutPassword } from './types/user.types';
import { PaginationHelper } from '../../helpers/pagination.helper';

@Injectable()
export class UserService {
  private readonly columnsToBeSelected: SelectExpression<DB, 'User'>[] = [
    'id',
    'username',
    'isActive',
    'role',
    'streamId',
    'createdAt',
    'updatedAt'
  ];
  constructor(@Inject('KYSELY') private readonly db: Kysely<DB>) {}

  async findMany(
    columnsToBeSelected: SelectExpression<DB, 'User'>[],
    where?: FindWhere<'User'>,
    offset?: number,
    limit?: number
  ): Promise<UserModel[]> {
    let query = this.db.selectFrom('User').select(columnsToBeSelected);

    if (where) {
      query = query.where(
        where.criteria,
        where.matchCondition,
        where.criteriaValue
      );
    }

    if (offset || offset === 0) {
      query = query.offset(offset);
    }

    if (limit || limit === 0) {
      query = query.limit(limit);
    }

    return await query.execute();
  }

  async findUnique(
    where: FindWhere<'User'>,
    auth: boolean
  ): Promise<UserModel> {
    const columnsToBeSelected: SelectExpression<DB, 'User'>[] = auth
      ? [...this.columnsToBeSelected, 'password']
      : this.columnsToBeSelected;
    const query = this.db
      .selectFrom('User')
      .select(columnsToBeSelected)
      .where(where.criteria, where.matchCondition, where.criteriaValue);

    return await query.executeTakeFirst();
  }

  async findCount(where?: FindWhere<'User'>): Promise<Count> {
    let query = this.db
      .selectFrom('User')
      .select(sql<string>`cast(count(id) as integer)`.as('count'));

    if (where) {
      query = query.where(
        where.criteria,
        where.matchCondition,
        where.criteriaValue
      );
    }

    return (await query.executeTakeFirst()) as unknown as Count;
  }

  async findRoles(): Promise<QueryResult<Role[]>> {
    return await sql<
      Role[]
    >`select enumlabel as role from pg_enum join pg_type on pg_enum.enumtypid = pg_type.oid where pg_type.typname = 'Role' order by enumsortorder;`.execute(
      this.db
    );
  }

  async findManyWithPagination({
    findWhere,
    page,
    limit
  }: FindManyReqDto<'User'>): Promise<FindManyResDto<UserWithoutPassword[]>> {
    const offset = PaginationHelper.getPagninationOffset(page, limit);

    const [data, dataCount] = await Promise.all([
      this.findMany(this.columnsToBeSelected, findWhere, offset, limit),
      this.findCount(findWhere)
    ]);

    const meta = PaginationHelper.buildPaginationMeta(
      dataCount.count,
      page,
      limit
    );

    return {
      data,
      meta
    };
  }

  async create(dto: InsertObject<DB, 'User'>): Promise<UserModel> {
    const query = this.db
      .insertInto('User')
      .values(dto)
      .returning(this.columnsToBeSelected);

    return await query.executeTakeFirst();
  }

  async update(
    dto: UpdateObject<DB, 'User'>,
    where: FindWhere<'User'>
  ): Promise<UserModel> {
    const query = this.db
      .updateTable('User')
      .set(dto)
      .where(where.criteria, where.matchCondition, where.criteriaValue)
      .returning(this.columnsToBeSelected);

    return await query.executeTakeFirst();
  }

  async delete(where: FindWhere<'User'>): Promise<UserModel> {
    const query = this.db
      .deleteFrom('User')
      .where(where.criteria, where.matchCondition, where.criteriaValue)
      .returning(this.columnsToBeSelected);

    return await query.executeTakeFirst();
  }
}

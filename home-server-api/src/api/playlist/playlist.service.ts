import {
  HttpException,
  Inject,
  Injectable,
  InternalServerErrorException,
  NotFoundException
} from '@nestjs/common';
import {
  InsertObject,
  Kysely,
  SelectExpression,
  sql,
  UpdateObject
} from 'kysely';
import { DB } from '../../kysely/types/types';
import { Count, FindWhere } from '../../kysely/types/common.classes';
import { PlaylistModel } from './model/playlist.model';
import { FindManyReqDto, FindManyResDto } from '../../common/find-many.dto';
import { PaginationHelper } from '../../helpers/pagination.helper';

@Injectable()
export class PlaylistService {
  private readonly columnsToBeSelected: SelectExpression<DB, 'Playlist'>[] = [
    'id',
    'title',
    'description',
    'createdBy',
    'createdAt',
    'updatedAt'
  ];
  constructor(@Inject('KYSELY') private readonly db: Kysely<DB>) {}

  async findMany(
    where?: FindWhere<'Playlist'>,
    offset?: number,
    limit?: number
  ): Promise<PlaylistModel[]> {
    let query = this.db.selectFrom('Playlist').select(this.columnsToBeSelected);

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

  async findUnique(where: FindWhere<'Playlist'>): Promise<PlaylistModel> {
    const query = this.db
      .selectFrom('Playlist')
      .select(this.columnsToBeSelected)
      .where(where.criteria, where.matchCondition, where.criteriaValue);

    return await query.executeTakeFirst();
  }

  async findCount(where?: FindWhere<'Playlist'>): Promise<Count> {
    let query = this.db
      .selectFrom('Playlist')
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

  async findManyWithPagination({
    findWhere,
    page,
    limit
  }: FindManyReqDto<'Playlist'>): Promise<FindManyResDto<PlaylistModel[]>> {
    const offset = PaginationHelper.getPagninationOffset(page, limit);

    const [data, dataCount] = await Promise.all([
      this.findMany(findWhere, offset, limit),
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

  async create(dto: InsertObject<DB, 'Playlist'>): Promise<PlaylistModel> {
    const query = this.db
      .insertInto('Playlist')
      .values(dto)
      .returning(this.columnsToBeSelected);

    return await query.executeTakeFirst();
  }

  async update(
    dto: UpdateObject<DB, 'Playlist'>,
    where: FindWhere<'Playlist'>
  ): Promise<PlaylistModel> {
    const query = this.db
      .updateTable('Playlist')
      .set(dto)
      .where(where.criteria, where.matchCondition, where.criteriaValue)
      .returning(this.columnsToBeSelected);

    return await query.executeTakeFirst();
  }

  async delete(where: FindWhere<'Playlist'>): Promise<PlaylistModel> {
    const query = this.db
      .deleteFrom('Playlist')
      .where(where.criteria, where.matchCondition, where.criteriaValue)
      .returning(this.columnsToBeSelected);

    return await query.executeTakeFirst();
  }

  async deleteTransaction(
    where: FindWhere<'Playlist'>,
    wherePlaylistItem: FindWhere<'PlaylistItem'>
  ): Promise<void> {
    const transaction = await this.db.startTransaction().execute();

    try {
      const deletedPlaylist = await transaction
        .deleteFrom('Playlist')
        .where(where.criteria, where.matchCondition, where.criteriaValue)
        .returning(this.columnsToBeSelected)
        .executeTakeFirst();

      if (!deletedPlaylist) {
        throw new NotFoundException({
          message: `Playlist to be deleted is not found. (ID: ${where.criteriaValue})`
        });
      }

      await transaction
        .deleteFrom('PlaylistItem')
        .where(
          wherePlaylistItem.criteria,
          wherePlaylistItem.matchCondition,
          wherePlaylistItem.criteriaValue
        )
        .execute();

      await transaction.commit().execute();
    } catch (error) {
      await transaction.rollback().execute();

      if (error instanceof HttpException) {
        if (error.getStatus() === 404) throw error;
      }

      if (error instanceof Error) {
        throw new InternalServerErrorException({
          message: error.message ? error.message : 'Error occurred.'
        });
      }
    }
  }
}

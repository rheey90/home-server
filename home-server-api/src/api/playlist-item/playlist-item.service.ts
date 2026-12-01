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
  SelectQueryBuilder,
  sql,
  UpdateObject
} from 'kysely';
import { DB } from '../../kysely/types/types';
import { Count, FindWhere } from '../../kysely/types/common.classes';
import { PlaylistItemModel } from './model/playlist-item.model';
import { PlaylistItemsToBeDeleted } from './types/playlist-item.types';
import { ConfigService } from '@nestjs/config';
import { StreamHelper } from '../../helpers/stream.helper';

@Injectable()
export class PlaylistItemService {
  private readonly columnsToBeSelected: SelectExpression<DB, 'PlaylistItem'>[] =
    ['id', 'playlistId', 'songId', 'position', 'createdAt', 'updatedAt'];
  private readonly streamSecret: string;
  constructor(
    @Inject('KYSELY') private readonly db: Kysely<DB>,
    private readonly configService: ConfigService
  ) {
    this.streamSecret = this.configService.get<string>('stream.secret');
  }

  async findMany(
    where?: FindWhere<'PlaylistItem'>,
    offset?: number,
    limit?: number
  ): Promise<PlaylistItemModel[]> {
    let query = this.db
      .selectFrom('PlaylistItem')
      .select(this.columnsToBeSelected);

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

  async findManyWithJoin<T>(
    selectFn: (
      qb: SelectQueryBuilder<DB, any, any>
    ) => SelectQueryBuilder<DB, any, T>,
    join:
      | ((
          qb: SelectQueryBuilder<DB, 'PlaylistItem', {}>
        ) => SelectQueryBuilder<DB, any, any>)
      | undefined,
    streamId: string,
    where?: FindWhere<'PlaylistItem'>,
    offset?: number,
    limit?: number,
    orderBy?: { column: string; direction: 'asc' | 'desc' }[]
  ): Promise<T[]> {
    let query = this.db.selectFrom('PlaylistItem') as SelectQueryBuilder<
      DB,
      any,
      any
    >;

    query = query.$call(selectFn);

    query = query.$call(join);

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

    if (orderBy) {
      for (const { column, direction } of orderBy) {
        query = query.orderBy(column, direction);
      }
    }

    const data = await query.execute();

    return data.map((playlistItem) => {
      const signedUrl = StreamHelper.encryptUrl(
        playlistItem.songId,
        streamId,
        this.streamSecret
      );

      return {
        ...playlistItem,
        signedUrl
      };
    });
  }

  async findUnique(
    where: FindWhere<'PlaylistItem'>
  ): Promise<PlaylistItemModel> {
    const query = this.db
      .selectFrom('PlaylistItem')
      .select(this.columnsToBeSelected)
      .where(where.criteria, where.matchCondition, where.criteriaValue);

    return await query.executeTakeFirst();
  }

  async findCount(where?: FindWhere<'PlaylistItem'>): Promise<Count> {
    let query = this.db
      .selectFrom('PlaylistItem')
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

  async create(
    dto: InsertObject<DB, 'PlaylistItem'>
  ): Promise<PlaylistItemModel> {
    const query = this.db
      .insertInto('PlaylistItem')
      .values(dto)
      .returning(this.columnsToBeSelected);

    return await query.executeTakeFirst();
  }

  async update(
    dto: UpdateObject<DB, 'PlaylistItem'>,
    where: FindWhere<'PlaylistItem'>
  ): Promise<PlaylistItemModel> {
    const query = this.db
      .updateTable('PlaylistItem')
      .set(dto)
      .where(where.criteria, where.matchCondition, where.criteriaValue)
      .returning(this.columnsToBeSelected);

    return await query.executeTakeFirst();
  }

  async upsert(
    dto: InsertObject<DB, 'PlaylistItem'>
  ): Promise<PlaylistItemModel> {
    const query = this.db
      .insertInto('PlaylistItem')
      .values(dto)
      .onConflict((oc) => oc.columns(['playlistId', 'songId']).doUpdateSet(dto))
      .returning(this.columnsToBeSelected);

    return await query.executeTakeFirst();
  }

  async delete(where: FindWhere<'PlaylistItem'>): Promise<PlaylistItemModel> {
    const query = this.db
      .deleteFrom('PlaylistItem')
      .where(where.criteria, where.matchCondition, where.criteriaValue)
      .returning(this.columnsToBeSelected);

    return await query.executeTakeFirst();
  }

  async updateTransaction(
    deleteDtos: PlaylistItemsToBeDeleted[],
    upsertDtos: InsertObject<DB, 'PlaylistItem'>[]
  ): Promise<PlaylistItemModel[]> {
    const transaction = await this.db.startTransaction().execute();

    try {
      const deletedPlaylistItems = deleteDtos.map(async (dto) => {
        const deletedPlaylistItemData = await transaction
          .deleteFrom('PlaylistItem')
          .where('id', '=', dto.id)
          .returning(this.columnsToBeSelected)
          .executeTakeFirst();

        if (!deletedPlaylistItemData) {
          throw new NotFoundException({
            message: `Playlist item to be deleted is not found. (ID: ${dto.id})`
          });
        }
      });

      await Promise.all(deletedPlaylistItems);

      const upsertedPlaylistItems = upsertDtos.map(
        async (dto) =>
          await transaction
            .insertInto('PlaylistItem')
            .values(dto)
            .onConflict((oc) =>
              oc.columns(['playlistId', 'songId']).doUpdateSet(dto)
            )
            .returning(this.columnsToBeSelected)
            .executeTakeFirst()
      ) as unknown as PlaylistItemModel[];

      const results = await Promise.all(upsertedPlaylistItems);

      await transaction.commit().execute();

      return results;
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

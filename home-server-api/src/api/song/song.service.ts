import { Inject, Injectable } from '@nestjs/common';
import { Kysely, sql, UpdateObject } from 'kysely';
import { DB } from '../../kysely/types/types';
import { SelectExpression } from 'kysely';
import { Count, FindWhere } from '../../kysely/types/common.classes';
import { SongModel } from './model/song.model';
import { InsertObject } from 'kysely';
import { AdminFindManySongsReqDto } from '../admin/dtos/admin.find-many-songs.dto';
import { FindManyResDto } from '../../common/find-many.dto';
import { PaginationHelper } from '../../helpers/pagination.helper';
import { SongSearchReqDto } from './dtos/song.search.dto';
import { SongWithSignedUrl } from './model/song-with-signed-url.model';
import { ConfigService } from '@nestjs/config';
import { StreamHelper } from '../../helpers/stream.helper';

@Injectable()
export class SongService {
  private readonly columnsToBeSelected: SelectExpression<DB, 'Song'>[] = [
    'id',
    'title',
    'artist',
    'album',
    'directory',
    'duration',
    'uploadedBy',
    'createdAt',
    'updatedAt'
  ];
  private readonly streamSecret: string;
  constructor(
    @Inject('KYSELY') private readonly db: Kysely<DB>,
    private readonly configService: ConfigService
  ) {
    this.streamSecret = this.configService.get<string>('stream.secret');
  }

  async findMany(
    where?: FindWhere<'Song'>,
    offset?: number,
    limit?: number
  ): Promise<SongModel[]> {
    let query = this.db.selectFrom('Song').select(this.columnsToBeSelected);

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

  async findUnique(where: FindWhere<'Song'>): Promise<SongModel> {
    const query = this.db
      .selectFrom('Song')
      .select(this.columnsToBeSelected)
      .where(where.criteria, where.matchCondition, where.criteriaValue);

    return await query.executeTakeFirst();
  }

  async findCount(where?: FindWhere<'Song'>): Promise<Count> {
    let query = this.db
      .selectFrom('Song')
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

  async findManyPagination({
    findWhere,
    page,
    limit
  }: AdminFindManySongsReqDto): Promise<FindManyResDto<SongModel[]>> {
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

  async search(
    queryString: string,
    offset?: number,
    limit?: number
  ): Promise<SongModel[]> {
    let query = this.db
      .selectFrom('Song')
      .select(this.columnsToBeSelected)
      .where((eb) =>
        eb.or([
          eb('artist', 'ilike', `%${queryString}%`),
          eb('title', 'ilike', `%${queryString}%`),
          eb('album', 'ilike', `%${queryString}%`)
        ])
      );

    if (offset || offset === 0) {
      query = query.offset(offset);
    }

    if (limit || limit === 0) {
      query = query.limit(limit);
    }

    query = query.orderBy('artist', 'asc');

    return await query.execute();
  }

  async searchCount(queryString: string): Promise<Count> {
    let query = this.db
      .selectFrom('Song')
      .select((eb) => eb.fn.count<number>('id').as('count'))
      .where((eb) =>
        eb.or([
          eb('artist', 'ilike', `%${queryString}%`),
          eb('title', 'ilike', `%${queryString}%`),
          eb('album', 'ilike', `%${queryString}%`)
        ])
      );

    return await query.executeTakeFirst();
  }

  async searchAndCount(
    query: SongSearchReqDto,
    streamId: string
  ): Promise<FindManyResDto<SongWithSignedUrl[]>> {
    const { queryString, page, limit } = query;

    const offset = PaginationHelper.getPagninationOffset(page, limit);

    const [songData, count] = await Promise.all([
      this.search(queryString, offset, limit),
      this.searchCount(queryString)
    ]);

    const data = songData.map((song) => {
      const signedUrl = StreamHelper.encryptUrl(
        song.id,
        streamId,
        this.streamSecret
      );

      return {
        ...song,
        signedUrl
      };
    });

    const meta = PaginationHelper.buildPaginationMeta(count.count, page, limit);

    return {
      data,
      meta
    };
  }

  async create(
    columnsToBeReturned: SelectExpression<DB, 'Song'>[],
    dto: InsertObject<DB, 'Song'>
  ): Promise<SongModel> {
    const query = this.db
      .insertInto('Song')
      .values(dto)
      .returning(columnsToBeReturned);

    return await query.executeTakeFirst();
  }

  async update(
    columnsToBeReturned: SelectExpression<DB, 'Song'>[],
    dto: UpdateObject<DB, 'Song'>,
    where: FindWhere<'Song'>
  ): Promise<SongModel> {
    const query = this.db
      .updateTable('Song')
      .set(dto)
      .where(where.criteria, where.matchCondition, where.criteriaValue)
      .returning(columnsToBeReturned);

    return await query.executeTakeFirst();
  }

  async delete(where: FindWhere<'Song'>): Promise<SongModel> {
    const query = this.db
      .deleteFrom('Song')
      .where(where.criteria, where.matchCondition, where.criteriaValue)
      .returning(this.columnsToBeSelected);

    return await query.executeTakeFirst();
  }
}

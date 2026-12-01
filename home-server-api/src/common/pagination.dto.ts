import { ApiProperty } from '@nestjs/swagger';

export class PaginationMeta {
  @ApiProperty({ description: 'Total number of data', type: Number })
  total: number;

  @ApiProperty({ description: 'Current page', type: Number })
  page: number;

  @ApiProperty({ description: 'Limit', type: Number })
  limit: number;

  @ApiProperty({ description: 'Total pages', type: Number })
  totalPages: number;

  @ApiProperty({ description: 'Has next page', type: Boolean })
  hasNextPage: boolean;

  @ApiProperty({ description: 'Has previous page', type: Boolean })
  hasPreviousPage: boolean;
}

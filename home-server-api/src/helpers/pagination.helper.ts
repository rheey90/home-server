import { PaginationMeta } from '../common/pagination.dto';

export class PaginationHelper {
  static buildPaginationMeta(
    total: number,
    page?: number,
    limit?: number
  ): PaginationMeta {
    const pageToBeReturned = page ?? 1;
    const limitToBeReturned = limit ?? 10;
    const totalPages = Math.ceil(total / limitToBeReturned);
    const hasNextPage = page < totalPages;
    const hasPreviousPage = page > 1;

    return {
      total,
      page: pageToBeReturned,
      limit: limitToBeReturned,
      totalPages,
      hasNextPage,
      hasPreviousPage
    };
  }

  static getPagninationOffset(page: number, limit: number): number {
    return (page - 1) * limit;
  }
}

import { SelectExpression } from 'kysely';
import { DB } from '../kysely/types/types';

export class DatabaseHelper {
  static processColumnsForJoin<T extends keyof DB>(
    columns: SelectExpression<DB, T>[],
    table: string
  ): SelectExpression<DB, T>[] {
    return columns.map((column) => `${table}.${column}`) as SelectExpression<
      DB,
      T
    >[];
  }
}

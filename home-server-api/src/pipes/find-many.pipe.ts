import { PipeTransform } from '@nestjs/common';

const transformToJsonUnlessUndefined = (value?: string) => {
  return value === undefined ? value : JSON.parse(value);
};

export class FindManyPipe<T> implements PipeTransform {
  transform(value: any) {
    const { findWhere, ...rest } = value;

    return {
      ...rest,
      findWhere: transformToJsonUnlessUndefined(findWhere)
    } as T;
  }
}

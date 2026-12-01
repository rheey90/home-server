import { ArgumentMetadata, PipeTransform } from '@nestjs/common';

const tranformUnlessUndefined = (value?: string) => {
  return value === undefined ? value : JSON.parse(value);
};

export class FindCountPipe<T> implements PipeTransform {
  transform(value: any) {
    const { findWhere, ...rest } = value;

    return {
      ...rest,
      findWhere: tranformUnlessUndefined(findWhere)
    } as T;
  }
}

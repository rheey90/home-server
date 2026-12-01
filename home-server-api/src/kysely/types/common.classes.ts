import { ReferenceExpression } from 'kysely';
import { DB } from './types';
import { ComparisonOperatorExpression } from 'kysely';
import { IsNotEmpty, IsString } from 'class-validator';
import { ValidatorHelper } from '../../helpers/validator.helper';
import { ApiProperty } from '@nestjs/swagger';

export class FindWhere<T extends keyof DB> {
  @ApiProperty({ description: 'Find where criteria', type: String })
  @IsString({
    message: ValidatorHelper.createIsStringErrorMessage('FindWhere criteria')
  })
  @IsNotEmpty({
    message: ValidatorHelper.createIsNotEmptyErrorMessage('FindWhere criteria')
  })
  criteria: ReferenceExpression<DB, T>;

  @ApiProperty({ description: 'Find where match condition', type: String })
  @IsString({
    message: ValidatorHelper.createIsStringErrorMessage(
      'FindWhere match condition'
    )
  })
  @IsNotEmpty({
    message: ValidatorHelper.createIsNotEmptyErrorMessage(
      'FindWhere match condition'
    )
  })
  matchCondition: ComparisonOperatorExpression;

  @ApiProperty({
    description: 'Criteria value',
    type: String || Number || Boolean || Date
  })
  criteriaValue: string | number | boolean | Date;
}

export class Count {
  @ApiProperty({ description: 'Count', type: Number })
  count: number;
}

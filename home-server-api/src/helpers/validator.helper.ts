import { NotAcceptableException } from '@nestjs/common';

export class ValidatorHelper {
  static createIsNotEmptyErrorMessage(criterion: string): string {
    if (!criterion) {
      throw new NotAcceptableException({
        message: 'Cannot enter empty string'
      });
    }

    return `${criterion} cannot contain empty string`;
  }

  static createIsNumberErrorMessage(criterion: string): string {
    if (!criterion) {
      throw new NotAcceptableException({
        message: 'Cannot enter empty string'
      });
    }

    return `${criterion} must be a number value.`;
  }

  static createIsStringErrorMessage(criterion: string): string {
    if (!criterion) {
      throw new NotAcceptableException({
        message: 'Cannot enter empty string'
      });
    }

    return `${criterion} must be a string value.`;
  }

  static createIsBooleanErrorMessage(criterion: string): string {
    if (!criterion) {
      throw new NotAcceptableException({
        message: `Cannot enter empty string`
      });
    }

    return `${criterion} must be a boolean value.`;
  }

  static createLengthErrorMessage(
    criterion: string,
    min: number,
    max?: number
  ): string {
    if (!criterion) {
      throw new NotAcceptableException({
        message: `Cannot enter empty string`
      });
    }

    let output = `${criterion} must be at least ${min} characters`;

    if (max) {
      output += `and cannot be more than ${max} characters`;
    }

    return output;
  }

  static createIsDateStringErrorMessage(criterion: string): string {
    if (!criterion) {
      throw new NotAcceptableException({
        message: `Cannot enter empty string`
      });
    }

    return `${criterion} must be in 'YYYY-MM-DD' format.`;
  }

  static createIsNumberStringErrorMessage(criterion: string): string {
    if (!criterion) {
      throw new NotAcceptableException({
        message: `Cannot enter empty string`
      });
    }

    return `${criterion} must be a number string value.`;
  }

  static createIsAlphanumericErrorMessage(criterion: string): string {
    if (!criterion) {
      throw new NotAcceptableException({
        message: `Cannot enter empty string`
      });
    }

    return `${criterion} must be an alphanumeric value.`;
  }

  static createIsDateErrorMessage(criterion: string): string {
    if (!criterion) {
      throw new NotAcceptableException({
        message: `Cannot enter empty string`
      });
    }

    return `${criterion} must be a date value.`;
  }

  static createNotContainsErrorMessage(
    criterion: string,
    notContainsString: string
  ): string {
    if (!criterion) {
      throw new NotAcceptableException({
        message: `Cannot enter empty string`
      });
    }

    return `${criterion} cannot contain ${notContainsString}.`;
  }

  static createIsEmailErrorMessage(): string {
    return 'Email must be in email format.';
  }

  static createIsUUIDErrorMessage(criterion: string): string {
    if (!criterion) {
      throw new NotAcceptableException({
        message: `Cannot enter empty string`
      });
    }

    return `${criterion} must be an UUID`;
  }

  static createIsStrongPasswordErrorMessage(): string {
    return 'Password must be at least 6 characters long, and must contain at least 1 lower case, upper case, number, and special character.';
  }

  static createIsArrayErrorMessage(criterion: string): string {
    if (!criterion) {
      throw new NotAcceptableException({
        message: 'Cannot enter empty string'
      });
    }

    return `${criterion} has to be an array.`;
  }
}

import { ExceptionDto } from '../common/exception.dto';

export class SwaggerException {
  static BadRequest = {
    description: 'Bad request',
    type: ExceptionDto
  };

  static Unauthorized = {
    description: 'Unauthorized',
    type: ExceptionDto
  };

  static Forbidden = {
    description: 'Forbidden',
    type: ExceptionDto
  };

  static NotFound = {
    description: 'Not found',
    type: ExceptionDto
  };

  static NotAcceptable = {
    description: 'Not acceptable',
    type: ExceptionDto
  };

  static InternalServerError = {
    description: 'Internal server error',
    type: ExceptionDto
  };
}

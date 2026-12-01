import { SwaggerSuccess } from '../swagger.success';

export class SwaggerStream {
  static Stream = {
    Operation: {
      description: 'Stream music file.'
    },
    OkResponse: {
      description: SwaggerSuccess.OkResponse.description,
      schema: {
        type: 'string',
        format: 'binary'
      }
    }
  };
}

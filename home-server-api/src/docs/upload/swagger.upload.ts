import {
  UploadCreateReqDto,
  UploadCreateResDto
} from '../../api/upload/dtos/upload.create.dto';
import { SwaggerSuccess } from '../swagger.success';

export class SwaggerUpload {
  static Create = {
    Operation: {
      description: 'Upload multiple music files.'
    },
    Body: {
      type: UploadCreateReqDto
    },
    Consumes: 'multipart/form-data',
    CreatedResponse: {
      description: SwaggerSuccess.CreatedResponse.description,
      type: UploadCreateResDto
    },
    Success: 'Uploaded multiple music files.'
  };
}

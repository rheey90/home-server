import { SetMetadata } from '@nestjs/common';

export const IsActive = (...isActive: string[]) => {
  return SetMetadata('isActive', isActive);
};

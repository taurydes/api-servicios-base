import { SetMetadata } from '@nestjs/common';

export const PERMISSION_KEY = 'permissions';
export const Permission = (permissions: string | string[]) =>
  SetMetadata(PERMISSION_KEY, Array.isArray(permissions) ? permissions : [permissions]);
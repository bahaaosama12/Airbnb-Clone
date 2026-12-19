import { SetMetadata } from '@nestjs/common';
import { Roles } from '../../common/constants/index.js';

export const ROLES_KEY = 'roles';
export const Authorize = (...roles: Roles[]) => SetMetadata(ROLES_KEY, roles);

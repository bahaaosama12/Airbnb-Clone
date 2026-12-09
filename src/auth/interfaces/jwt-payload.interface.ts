import { Roles } from '../../common/constants/index.js';

export interface JwtPayload {
  id: string;
  role: Roles;
}

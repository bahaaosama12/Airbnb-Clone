import { Roles } from '../../common/constants/index.js';

export interface CurrentUserData {
  _id: string;
  name: string;
  email: string;
}

export interface IPrincipal {
  user: CurrentUserData;
  role: Roles;
}

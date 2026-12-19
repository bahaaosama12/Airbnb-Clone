import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { RequestWithUser } from '../guards/jwt-auth.guard.js';
import { CurrentUserData, IPrincipal } from '../interfaces/principal.interface.js';
import { Roles } from '../../common/constants/index.js';

export const CurrentAccount = createParamDecorator(
  (data: unknown, context: ExecutionContext) => {
    const request = context.switchToHttp().getRequest<RequestWithUser>();
    if (!request) return null;

    const { user, role } = request.principal;
    return new Principal(user, role);
  },
);

export class Principal implements IPrincipal {
  constructor(
    public user: CurrentUserData,
    public role: Roles,
  ) {}
}

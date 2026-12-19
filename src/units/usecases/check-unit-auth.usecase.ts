import { Injectable } from '@nestjs/common';
import { CurrentUserData } from '../../auth/interfaces/principal.interface.js';
import { ForbiddenException } from '../../common/errors-handling/custom-exceptions/forbidden.exception.js';

@Injectable()
export class CheckUnitAuthUseCase {
  execute(unitOwnerId: string, currentUser: CurrentUserData): void {
    if (currentUser._id.toString() !== unitOwnerId)
      throw new ForbiddenException(
        'You are not allowed. only unit owner can do that',
      );
  }
}

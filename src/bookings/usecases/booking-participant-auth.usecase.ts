import { Injectable } from '@nestjs/common';
import { ForbiddenException } from '../../common/errors-handling/custom-exceptions/forbidden.exception.js';

@Injectable()
export class BookingParticipantAuthUsecase {
  checkGuestAuth(bookingGuest: string, currentUser: string) {
    if (bookingGuest !== currentUser)
      throw new ForbiddenException(
        'You are not authorized to update this booking',
      );
  }

  checkHostAuth(bookingHost: string, currentUser: string) {
    if (bookingHost !== currentUser)
      throw new ForbiddenException(
        'You are not authorized to update this booking',
      );
  }
}

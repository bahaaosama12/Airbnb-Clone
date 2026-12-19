import { Injectable } from '@nestjs/common';

import { BookingRepository } from '../repositories/booking.repository.js';
import { NotFoundException } from '../../common/errors-handling/custom-exceptions/not-found.exception.js';
import { ForbiddenException } from '../../common/errors-handling/custom-exceptions/forbidden.exception.js';

@Injectable()
export class CheckBookingAuthUsecase {
  constructor(private readonly bookingRepository: BookingRepository) {}

  async execute(bookingId: string, userId: string): Promise<void> {
    const booking = await this.bookingRepository.findById(bookingId);
    if (!booking) throw new NotFoundException('Booking not found');

    if (
      booking.guest.toString() !== userId.toString() &&
      booking.host.toString() !== userId.toString()
    )
      throw new ForbiddenException(
        'You are not authorized to access this booking',
      );
  }
}

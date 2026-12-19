import { Injectable } from '@nestjs/common';
import { BookingRepository } from '../repositories/booking.repository.js';
import { CancelBookingByGuestDto } from '../dtos/cancel-booking-by-guest.dto.js';
import { CurrentUserData } from '../../auth/interfaces/principal.interface.js';
import { BookingResponseDto } from '../dtos/booking-response.dto.js';
import { NotFoundException } from '../../common/errors-handling/custom-exceptions/not-found.exception.js';
import { BookingParticipantAuthUsecase } from './booking-participant-auth.usecase.js';
import { FindOneUseCase } from './find-one.usecase.js';
import { BookingStatus } from '../enums/booking-status.enum.js';
import { BadRequestException } from '../../common/errors-handling/custom-exceptions/bad-request.exception.js';
import { CancelBy } from '../enums/cancel-by.enum.js';
import { plainToInstance } from 'class-transformer';

@Injectable()
export class CancelBookingByGuestUseCase {
  constructor(
    private readonly bookingRepository: BookingRepository,
    private readonly bookingParticipantAuthUsecase: BookingParticipantAuthUsecase,
    private readonly findOneUseCase: FindOneUseCase,
  ) {}

  async execute(
    id: string,
    body: CancelBookingByGuestDto,
    user: CurrentUserData,
  ): Promise<BookingResponseDto> {
    // 1. find booking by id
    const booking = await this.findOneUseCase.execute({ _id: id });

    // 2. validate if the user is the booking guest
    this.bookingParticipantAuthUsecase.checkGuestAuth(
      booking?.guest.toString(),
      user._id.toString(),
    );

    // 3. check booking to be cancled not be cancelled, completed
    if (
      booking.status === BookingStatus.CANCELLED ||
      booking.status === BookingStatus.COMPLETED
    )
      throw new BadRequestException('Booking cannot be canceled');

    // 4. cancel booking
    const updatedBooking = await this.bookingRepository.findOneAndUpdate(
      { _id: id },
      {
        status: BookingStatus.CANCELLED,
        cancellationReason: body?.cancellationReason,
        cancellationDate: new Date(),
        cancelBy: CancelBy.GUEST,
      },
      { returnDocument: 'after', lean: true },
    );

    return plainToInstance(BookingResponseDto, updatedBooking);
  }
}

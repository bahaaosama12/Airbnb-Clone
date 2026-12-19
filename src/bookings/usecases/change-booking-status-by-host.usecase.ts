import { Injectable } from '@nestjs/common';
import { ChangeBookingStatusDto } from '../dtos/change-booking-status.dto.js';
import { CurrentUserData } from '../../auth/interfaces/principal.interface.js';
import { BookingResponseDto } from '../dtos/booking-response.dto.js';
import { BookingRepository } from '../repositories/booking.repository.js';
import { BookingParticipantAuthUsecase } from './booking-participant-auth.usecase.js';
import { FindOneUseCase } from './find-one.usecase.js';
import { BookingStatus } from '../enums/booking-status.enum.js';
import { BadRequestException } from '../../common/errors-handling/custom-exceptions/bad-request.exception.js';
import { CancelBy } from '../enums/cancel-by.enum.js';
import { plainToInstance } from 'class-transformer';

@Injectable()
export class ChangeBookingStatusByHostUseCase {
  constructor(
    private readonly bookingRepository: BookingRepository,
    private readonly bookingParticipantAuthUsecase: BookingParticipantAuthUsecase,
    private readonly findOneUsecase: FindOneUseCase,
  ) {}

  async execute(
    id: string,
    body: ChangeBookingStatusDto,
    user: CurrentUserData,
  ): Promise<BookingResponseDto> {
    const bookingToUpdate = await this.findOneUsecase.execute({ _id: id });

    // 1.check if the user is the host of the booking
    this.bookingParticipantAuthUsecase.checkHostAuth(
      bookingToUpdate.host.toString(),
      user._id.toString(),
    );

    // if host want approve the booking, make sure booking not approved, set approval
    if (
      body.status === BookingStatus.CONFIRMED &&
      bookingToUpdate.status === BookingStatus.CONFIRMED
    )
      throw new BadRequestException('Booking already approved');

    if (body.status === BookingStatus.CANCELLED) {
      await this.updateBookingStatusToCancel(id, bookingToUpdate.status, body);
    }

    const updatedBooking = await this.bookingRepository.findByIdAndUpdate(
      id,
      {
        status: body.status,
      },
      { returnDocument: 'after', lean: true },
    );

    // 4. return the updated booking
    return plainToInstance(BookingResponseDto, updatedBooking);
  }

  private async updateBookingStatusToCancel(
    id: string,
    currentBookingStatus: BookingStatus,
    body: ChangeBookingStatusDto,
  ) {
    // 2. if host want cancell the booking, make sure booking not cancelled, set cancellaion
    if (currentBookingStatus === BookingStatus.CANCELLED) {
      throw new BadRequestException('Booking already cancelled');
    }
    const updatedBooking = await this.bookingRepository.findByIdAndUpdate(
      id,
      {
        status: BookingStatus.CANCELLED,
        cancellationReason: body?.cancellationReason,
        cancellationDate: new Date(),
        cancellationBy: CancelBy.HOST,
      },
      { returnDocument: 'after', lean: true },
    );

    // TODO: Send email notification
    return plainToInstance(BookingResponseDto, updatedBooking);
  }
}

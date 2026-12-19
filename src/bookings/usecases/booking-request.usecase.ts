import { Injectable } from '@nestjs/common';
import { BookingRequestDto } from '../dtos/booking-request.dto.js';
import { BookingResponseDto } from '../dtos/booking-response.dto.js';
import { CurrentUserData } from '../../auth/interfaces/principal.interface.js';
import { BookingRepository } from '../repositories/booking.repository.js';
import { BookingValidationUseCase } from './booking-validation.usecase.js';
import { BookingCalculationUsecase } from './booking-calculation.usecase.js';
import dayjs from 'dayjs';
import { UnitsService } from '../../units/units.service.js';
import { plainToInstance } from 'class-transformer';
import { BadRequestException } from '../../common/errors-handling/custom-exceptions/bad-request.exception.js';

@Injectable()
export class BookingRequestUseCase {
  constructor(
    private readonly bookingRepository: BookingRepository,
    private readonly bookingValidationUseCase: BookingValidationUseCase,
    private readonly bookingCalculationUseCase: BookingCalculationUsecase,
    private readonly unitsService: UnitsService,
  ) {}
  async execute(
    body: BookingRequestDto,
    currentUser: CurrentUserData,
  ): Promise<BookingResponseDto> {
    return this.bookingRepository.withUnitLock(body.unit, async (session) => {
      const unit = await this.unitsService.findById(body.unit);
      if (unit.user === currentUser._id.toString())
        throw new BadRequestException('You cannot book your own unit');

      await this.bookingValidationUseCase.execute(body, session);
      const bookingCalculation = await this.bookingCalculationUseCase.execute(
        body.unit,
        body.checkIn,
        body.checkOut,
      );

      body.checkIn = dayjs(body.checkIn).toDate();
      body.checkOut = dayjs(body.checkOut).toDate();
      const bookingRequest = await this.bookingRepository.create(
        {
          ...body,
          guest: currentUser._id.toString(),
          host: unit.user,
          daysCount: bookingCalculation.daysCount,
          bookingAmount: bookingCalculation.bookingAmount,
          vat: bookingCalculation.vat,
          vatAmount: bookingCalculation.vatAmount,
          totalAmount: bookingCalculation.totalAmount,
          pricePerDay: bookingCalculation.pricePerDay,
        },
        { session },
      );

      // TODO: Send email notification to the host (unit.user)

      return plainToInstance(BookingResponseDto, bookingRequest.toObject());
    });
  }
}

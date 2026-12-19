import { Injectable } from '@nestjs/common';
import { CheckAvailabilityDto } from '../dtos/check-availability.dto.js';
import { AvailabilityResponseDto } from '../dtos/availability-response.dto.js';
import { BookingValidationUseCase } from './booking-validation.usecase.js';
import { BookingCalculationUsecase } from './booking-calculation.usecase.js';

@Injectable()
export class CheckAvailabilityUseCase {
  constructor(
    private readonly bookingValidationUseCase: BookingValidationUseCase,
    private readonly bookingCalculationUseCase: BookingCalculationUsecase,
  ) {}

  async execute(body: CheckAvailabilityDto): Promise<AvailabilityResponseDto> {
    // usecase for validation
    await this.bookingValidationUseCase.execute(body);

    // usecase for calculate booking total amount
    const bookingCalculation = await this.bookingCalculationUseCase.execute(
      body.unit,
      body.checkIn,
      body.checkOut,
    );

    // current usecase responsible for check availability
    return {
      available: true,
      ...bookingCalculation,
    };
  }
}

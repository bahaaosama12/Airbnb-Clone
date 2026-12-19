import { Injectable } from '@nestjs/common';
import { BookingRepository } from '../repositories/booking.repository.js';
import { BookingResponseDto } from '../dtos/booking-response.dto.js';
import { QueryFilter } from 'mongoose';
import { Booking } from '../schemas/booking.schema.js';
import { NotFoundException } from '../../common/errors-handling/custom-exceptions/not-found.exception.js';
import { plainToInstance } from 'class-transformer';

@Injectable()
export class FindOneUseCase {
  constructor(private readonly bookingRepository: BookingRepository) {}

  async execute(query: QueryFilter<Booking>): Promise<BookingResponseDto> {
    const booking = await this.bookingRepository.findOne(query);
    if (!booking) throw new NotFoundException('Booking not found');
    return plainToInstance(BookingResponseDto, booking);
  }
}

import { BookingStatus } from '../enums/booking-status.enum.js';
import { IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class ChangeBookingStatusDto {
  @IsNotEmpty()
  @IsEnum(BookingStatus)
  status: BookingStatus;

  @IsOptional()
  @IsString()
  cancellationReason?: string;
}

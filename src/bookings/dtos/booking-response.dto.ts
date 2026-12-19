import { BookingStatus } from '../enums/booking-status.enum.js';
import { GuestReview } from '../schemas/subdocument/guest-review.schema.js';

export class BookingResponseDto {
  _id: string;
  unit: string;
  guest: string;
  host: string;
  checkIn: number | Date;
  checkOut: number | Date;
  adultsCount?: number;
  kidsCount?: number;
  notes?: string;
  pricePerDay: number;
  daysCount: number;
  bookingAmount: number;
  vat: number;
  vatAmount: number;
  totalAmount: number;
  status: BookingStatus;
  cancellationReason?: string;
  guestReview?: GuestReview;
}

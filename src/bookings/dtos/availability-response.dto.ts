export class AvailabilityResponseDto {
  available: boolean;
  daysCount: number;
  pricePerDay: number;
  bookingAmount: number; // price per day * days count
  vatAmount: number; // booking amount * vat rate
  totalAmount: number; // booking amount + vat amount
}

import { describe, expect, it, vi } from 'vitest';
import { BookingValidationUseCase } from '../src/bookings/usecases/booking-validation.usecase.js';
import { BookingRepository } from '../src/bookings/repositories/booking.repository.js';
import { UnitsService } from '../src/units/units.service.js';
import { BookingStatus } from '../src/bookings/enums/booking-status.enum.js';
import { Test } from '@nestjs/testing';

async function setup() {
  const find = vi.fn().mockResolvedValue([]);
  const findById = vi.fn().mockResolvedValue({ adultsCount: 3, kidsCount: 2 });
  const module = await Test.createTestingModule({
    providers: [
      { provide: UnitsService, useValue: { findById } },
      { provide: BookingRepository, useValue: { find } },
      {
        provide: BookingValidationUseCase,
        useFactory: (units: UnitsService, bookings: BookingRepository) =>
          new BookingValidationUseCase(units, bookings),
        inject: [UnitsService, BookingRepository],
      },
    ],
  }).compile();
  const useCase = module.get(BookingValidationUseCase);
  return { useCase, find, findById };
}

describe('BookingValidationUseCase', () => {
  it('rejects reversed dates', async () => {
    const { useCase } = await setup();
    expect(() => useCase.validateDateRange(2000, 1000)).toThrow();
  });

  it('rejects a party above the unit capacity', async () => {
    const { useCase } = await setup();
    await expect(useCase.validateCapacity(4, 1, 'unit')).rejects.toThrow();
  });

  it('checks active bookings and excludes the booking being edited', async () => {
    const { useCase, find } = await setup();
    find.mockResolvedValue([{ _id: 'other' }]);
    await expect(useCase.validateUnitAvailability('unit', 1000, 2000, 'current')).rejects.toThrow();
    expect(find).toHaveBeenCalledWith(expect.objectContaining({
      unit: 'unit',
      status: { $in: [BookingStatus.PENDING, BookingStatus.CONFIRMED] },
      _id: { $ne: 'current' },
    }), { session: undefined });
  });
});

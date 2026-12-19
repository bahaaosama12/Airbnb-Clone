import { Module } from '@nestjs/common';
import { BookingsService } from './bookings.service.js';
import { BookingsController } from './bookings.controller.js';
import { BookingRepository } from './repositories/booking.repository.js';
import { MongooseModule } from '@nestjs/mongoose';
import { ModelNames } from '../common/data-access/index.js';
import { BookingSchema } from './schemas/booking.schema.js';
import { BookingCalculationUsecase } from './usecases/booking-calculation.usecase.js';
import { BookingValidationUseCase } from './usecases/booking-validation.usecase.js';
import { CheckAvailabilityUseCase } from './usecases/check-availability.usecase.js';
import { UnitsModule } from '../units/units.module.js';
import { AppSettingsModule } from '../app-settings/app-settings.module.js';
import { BookingRequestUseCase } from './usecases/booking-request.usecase.js';
import { FindAllBookingsUseCase } from './usecases/find-all-bookings.usecase.js';
import { FindMyBookingsUsecase } from './usecases/find-my-bookings.usecase.js';
import { FindAllQueryBuilder } from './query-builders/find-all-query-builder.js';
import { CheckBookingAuthUsecase } from './usecases/check-booking-auth.usecase.js';
import { FindByIdUseCase } from './usecases/find-by-id.usecase.js';
import { UpdateBookingByGuestUsecase } from './usecases/update-booking-by-guest.usecase.js';
import { CancelBookingByGuestUseCase } from './usecases/cancel-booking-by-guest.usecase.js';
import { BookingParticipantAuthUsecase } from './usecases/booking-participant-auth.usecase.js';
import { FindOneUseCase } from './usecases/find-one.usecase.js';
import { ChangeBookingStatusByHostUseCase } from './usecases/change-booking-status-by-host.usecase.js';
import { ReviewBookingUseCase } from './usecases/review-booking.usecase.js';
import { UnitReviewsModule } from '../unit-reviews/unit-reviews.module.js';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: ModelNames.BOOKINGS,
        schema: BookingSchema,
      },
    ]),
    AppSettingsModule,
    UnitsModule,
    UnitReviewsModule,
  ],
  providers: [
    BookingsService,
    BookingRepository,
    BookingCalculationUsecase,
    BookingValidationUseCase,
    CheckAvailabilityUseCase,
    BookingRequestUseCase,
    FindAllBookingsUseCase,
    FindMyBookingsUsecase,
    FindAllQueryBuilder,
    CheckBookingAuthUsecase,
    FindByIdUseCase,
    UpdateBookingByGuestUsecase,
    CancelBookingByGuestUseCase,
    BookingParticipantAuthUsecase,
    FindOneUseCase,
    ChangeBookingStatusByHostUseCase,
    ReviewBookingUseCase,
  ],
  controllers: [BookingsController],
})
export class BookingsModule {}

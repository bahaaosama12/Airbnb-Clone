import { Module } from '@nestjs/common';
import { RateLimitModule } from './common/rate-limit/rate-limit.module.js';
import { RateLimitGuard } from './common/rate-limit/rate-limit.guard.js';
import { APP_GUARD, APP_INTERCEPTOR } from '@nestjs/core';
import { CoreModule } from './core.module.js';
import { UsersModule } from './users/users.module.js';
import { AuthModule } from './auth/auth.module.js';
import { CountriesModule } from './countries/countries.module.js';
import { CitiesModule } from './cities/cities.module.js';
import { CurrenciesModule } from './currencies/currencies.module.js';
import { UnitCategoriesModule } from './unit-categories/unit-categories.module.js';
import { AppSettingsModule } from './app-settings/app-settings.module.js';
import { SystemAdminsModule } from './system-admins/system-admins.module.js';
import { UnitsModule } from './units/units.module.js';
import { FilesUploadModule } from './files-upload/files-upload.module.js';
import { BookingsModule } from './bookings/bookings.module.js';
import { UnitReviewsModule } from './unit-reviews/unit-reviews.module.js';
import { UnitFavoritesModule } from './unit-favorites/unit-favorites.module.js';
import { MailModule } from './mail/mail.module.js';
import { OtpModule } from './otp/otp.module.js';
import { ForgetPasswordModule } from './forget-password/forget-password.module.js';
import { JwtAuthGuard } from './auth/guards/jwt-auth.guard.js';
import { RolesGuard } from './auth/guards/roles.guard.js';
import { TransformResponseInterceptor } from './common/interceptors/transform-response.interceptor.js';

@Module({
  imports: [
    CoreModule,
    RateLimitModule,
    UsersModule,
    AuthModule,
    CountriesModule,
    CitiesModule,
    CurrenciesModule,
    UnitCategoriesModule,
    AppSettingsModule,
    SystemAdminsModule,
    UnitsModule,
    FilesUploadModule,
    BookingsModule,
    UnitReviewsModule,
    UnitFavoritesModule,
    MailModule,
    OtpModule,
    ForgetPasswordModule,
  ],
  providers: [
    { provide: APP_GUARD, useExisting: RateLimitGuard },
    { provide: APP_GUARD, useClass: JwtAuthGuard },
    { provide: APP_GUARD, useClass: RolesGuard },
    { provide: APP_INTERCEPTOR, useClass: TransformResponseInterceptor },
  ],
})
export class AppModule {}

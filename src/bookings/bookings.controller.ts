import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { BookingsService } from './bookings.service.js';
import { CheckAvailabilityDto } from './dtos/check-availability.dto.js';
import { AvailabilityResponseDto } from './dtos/availability-response.dto.js';
import { Public } from '../auth/decorators/public.decorator.js';
import { Authorize } from '../auth/decorators/roles.decorator.js';
import { Roles } from '../common/constants/index.js';
import { BookingRequestDto } from './dtos/booking-request.dto.js';
import { BookingResponseDto } from './dtos/booking-response.dto.js';
import {
  CurrentAccount,
  Principal,
} from '../auth/decorators/current-account.decorator.js';
import { FindAllBookingsDto } from './dtos/find-all-bookings.dto.js';
import { PaginatedResult } from '../common/data-access/index.js';
import { UpdateBookingRequestDto } from './dtos/update-booking-request.dto.js';
import { CancelBookingByGuestDto } from './dtos/cancel-booking-by-guest.dto.js';
import { ChangeBookingStatusDto } from './dtos/change-booking-status.dto.js';
import { GuestReviewDto } from './dtos/guest-review.dto.js';
import { API_TAGS } from '../common/swagger/index.js';
import {
  CancelBookingByGuestSwagger,
  ChangeBookingStatusByHostSwagger,
  CheckAvailabilitySwagger,
  CreateBookingSwagger,
  FindAllBookingsSwagger,
  FindBookingByIdSwagger,
  FindMyBookingsSwagger,
  ReviewBookingSwagger,
  UpdateBookingByGuestSwagger,
} from './swagger/index.js';

@ApiTags(API_TAGS.BOOKINGS)
@Controller('bookings')
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @CheckAvailabilitySwagger()
  @Public()
  @Get('/check-availability')
  async checkAvailability(
    @Query() query: CheckAvailabilityDto,
  ): Promise<AvailabilityResponseDto> {
    return this.bookingsService.checkAvailability(query);
  }

  @ApiBearerAuth()
  @CreateBookingSwagger()
  @Authorize(Roles.USER)
  @Post()
  async createBooking(
    @Body() body: BookingRequestDto,
    @CurrentAccount() principal: Principal,
  ): Promise<BookingResponseDto> {
    return this.bookingsService.createBooking(body, principal.user);
  }

  @ApiBearerAuth()
  @FindAllBookingsSwagger()
  @Authorize(Roles.SYSTEM_ADMIN)
  @Get()
  findAll(
    @Query() query: FindAllBookingsDto,
  ): Promise<PaginatedResult<BookingResponseDto>> {
    return this.bookingsService.findAll(query);
  }

  @ApiBearerAuth()
  @FindMyBookingsSwagger()
  @Authorize(Roles.USER)
  @Get('/me')
  findMine(
    @Query() query: FindAllBookingsDto,
    @CurrentAccount() principal: Principal,
  ): Promise<PaginatedResult<BookingResponseDto>> {
    return this.bookingsService.findMine(query, principal.user);
  }

  @ApiBearerAuth()
  @FindBookingByIdSwagger()
  @Get('/:id')
  async findById(
    @Param('id') id: string,
    @CurrentAccount() principal: Principal,
  ): Promise<BookingResponseDto> {
    return this.bookingsService.findById(id, principal);
  }

  @ApiBearerAuth()
  @UpdateBookingByGuestSwagger()
  @Authorize(Roles.USER)
  @Patch('/:id')
  async updateByGuest(
    @Param('id') id: string,
    @Body() body: UpdateBookingRequestDto,
    @CurrentAccount() principal: Principal,
  ): Promise<BookingResponseDto> {
    return this.bookingsService.updateByGuest(id, body, principal.user);
  }

  @ApiBearerAuth()
  @CancelBookingByGuestSwagger()
  @Authorize(Roles.USER)
  @Patch('/:id/cancel')
  async cancelByGuest(
    @Param('id') id: string,
    @Body() body: CancelBookingByGuestDto,
    @CurrentAccount() principal: Principal,
  ): Promise<BookingResponseDto> {
    return this.bookingsService.cancelByGuest(id, body, principal.user);
  }

  @ApiBearerAuth()
  @ChangeBookingStatusByHostSwagger()
  @Authorize(Roles.USER)
  @Patch('/:id/status')
  async changeStatusByHost(
    @Param('id') id: string,
    @Body() body: ChangeBookingStatusDto,
    @CurrentAccount() principal: Principal,
  ): Promise<BookingResponseDto> {
    return this.bookingsService.changeStatusByHost(id, body, principal.user);
  }

  @ApiBearerAuth()
  @ReviewBookingSwagger()
  @Authorize(Roles.USER)
  @Patch('/:id/submit-review')
  async reviewBooking(
    @Param('id') id: string,
    @Body() body: GuestReviewDto,
    @CurrentAccount() principal: Principal,
  ): Promise<BookingResponseDto> {
    return this.bookingsService.reviewBooking(id, body, principal.user);
  }
}

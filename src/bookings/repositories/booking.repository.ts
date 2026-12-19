import { Injectable } from '@nestjs/common';
import { BaseRepository, ModelNames } from '../../common/data-access/index.js';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Booking } from '../schemas/booking.schema.js';

@Injectable()
export class BookingRepository extends BaseRepository<Booking> {
  constructor(
    @InjectModel(ModelNames.BOOKINGS)
    private readonly bookModel: Model<Booking>,
  ) {
    super(bookModel);
  }
}

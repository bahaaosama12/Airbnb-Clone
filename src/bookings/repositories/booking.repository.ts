import { Injectable } from '@nestjs/common';
import { BaseRepository, ModelNames } from '../../common/data-access/index.js';
import { InjectModel } from '@nestjs/mongoose';
import { ClientSession, Model } from 'mongoose';
import { Booking } from '../schemas/booking.schema.js';
import { Unit } from '../../units/schemas/unit.schema.js';
import { NotFoundException } from '../../common/errors-handling/custom-exceptions/not-found.exception.js';

@Injectable()
export class BookingRepository extends BaseRepository<Booking> {
  constructor(
    @InjectModel(ModelNames.BOOKINGS)
    private readonly bookModel: Model<Booking>,
  ) {
    super(bookModel);
  }

  async withUnitLock<T>(
    unitId: string,
    action: (session: ClientSession) => Promise<T>,
  ): Promise<T> {
    const session = await this.bookModel.db.startSession();
    try {
      return await session.withTransaction(async () => {
        const unitModel = this.bookModel.db.model<Unit>(ModelNames.UNITS);
        const unit = await unitModel.findOneAndUpdate(
          { _id: unitId },
          { $inc: { bookingRevision: 1 } },
          { session, returnDocument: 'after' },
        );
        if (!unit) throw new NotFoundException('Unit not found');
        return action(session);
      });
    } finally {
      await session.endSession();
    }
  }
}

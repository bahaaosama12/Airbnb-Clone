import { Injectable } from '@nestjs/common';
import { BaseRepository, ModelNames } from '../../common/data-access/index.js';
import { Currency } from '../schema/currency.schema.js';
import { InjectModel } from '@nestjs/mongoose';
import { HydratedDocument, Model } from 'mongoose';

@Injectable()
export class CurrencyRepository extends BaseRepository<Currency> {
  constructor(
    @InjectModel(ModelNames.CURRENCIES)
    private readonly currencyModel: Model<Currency>
  ) {
    super(currencyModel);
  }
}

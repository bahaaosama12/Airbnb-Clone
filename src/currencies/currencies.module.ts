import { Module } from '@nestjs/common';
import { CurrenciesController } from './currencies.controller.js';
import { CurrenciesService } from './currencies.service.js';
import { MongooseModule } from '@nestjs/mongoose';
import { CurrencySchema } from './schema/currency.schema.js';
import { CreateCurrencyUsecase } from './use-cases/create-currency.usecase.js';
import { FindCurrencyByIdUsecase } from './use-cases/find-currency-by-id.usecase.js';
import { FindAllCurrenciesUsecase } from './use-cases/find-all-currencies.usecase.js';
import { SoftDeleteCurrencyUsecase } from './use-cases/soft-delete-currency.usecase.js';
import { UpdateCurrencyUsecase } from './use-cases/update-currency.usecase.js';
import { ModelNames } from '../common/data-access/index.js';
import { CurrencyRepository } from './repository/currency.repository.js';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: ModelNames.CURRENCIES, schema: CurrencySchema },
    ]),
  ],
  controllers: [CurrenciesController],
  providers: [
    CurrenciesService,
    CreateCurrencyUsecase,
    FindCurrencyByIdUsecase,
    FindAllCurrenciesUsecase,
    SoftDeleteCurrencyUsecase,
    UpdateCurrencyUsecase,
    CurrencyRepository,
  ],
  exports: [CurrenciesService],
})
export class CurrenciesModule {}

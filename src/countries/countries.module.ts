import { Module } from '@nestjs/common';
import { CountriesController } from './countries.controller.js';
import { CountriesService } from './countries.service.js';
import { MongooseModule } from '@nestjs/mongoose';
import { Country, CountrySchema } from './schema/country.schema.js';
import { CreateCountryUsecase } from './use-cases/create-country.usecase.js';
import { FindCountryByIdUsecase } from './use-cases/find-country-by-id.usecase.js';
import { FindAllCountriesUsecase } from './use-cases/find-all-countries.usecase.js';
import { SoftDeleteCountryUsecase } from './use-cases/soft-delete-country.usecase.js';
import { UpdateCountryUsecase } from './use-cases/update-country.usecase.js';
import { ModelNames } from '../common/data-access/index.js';
import { CountryRepository } from './repository/country.repository.js';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Country.name, schema: CountrySchema }]),
    MongooseModule.forFeature([
      { name: ModelNames.COUNTRIES, schema: CountrySchema },
    ]),
  ],
  controllers: [CountriesController],
  providers: [
    CountriesService,
    CreateCountryUsecase,
    FindCountryByIdUsecase,
    FindAllCountriesUsecase,
    SoftDeleteCountryUsecase,
    UpdateCountryUsecase,
    CountryRepository,
  ],
  exports : [
    CountriesService
  ]
})
export class CountriesModule {}
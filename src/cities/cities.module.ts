import { Module } from '@nestjs/common';
import { CitiesService } from './cities.service.js';
import { CitiesController } from './cities.controller.js';
import { ModelNames } from '../common/data-access/index.js';
import { MongooseModule } from '@nestjs/mongoose';
import { CitySchema } from './schema/city.schema.js';
import { CountriesModule } from '../countries/countries.module.js';
import { CreateCityUsecase } from './usecases/create-city.usecase.js';
import { FindAllCitysUsecase } from './usecases/find-all-cities-usecase.js';
import { CityRepository } from './repository/city.repository.js';
import { SoftDeleteCityUsecase } from './usecases/soft-delete-city.usecase.js';
import { UpdateCityUsecase } from './usecases/update-city.usecase.js';
import { FindCityByIdUsecase } from './usecases/find-city-by-id.usecase.js';
import { FindOneUsecase } from './use-cases/find-one.usecase.js';
@Module({
  imports: [
    MongooseModule.forFeature([
      { name: ModelNames.CITIES, schema: CitySchema },
    ]),
    CountriesModule,
  ],
  providers: [
    CitiesService,
    CreateCityUsecase,
    FindAllCitysUsecase,
    CityRepository,
    SoftDeleteCityUsecase,
    UpdateCityUsecase,
    FindCityByIdUsecase,
    FindOneUsecase,
  ],
  controllers: [CitiesController],
  exports: [CitiesService],
})
export class CitiesModule {}

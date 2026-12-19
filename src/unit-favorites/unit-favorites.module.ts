import { Module } from '@nestjs/common';
import { UnitFavoritesService } from './unit-favorites.service.js';
import { UnitFavoritesController } from './unit-favorites.controller.js';
import { UnitFavoriteRepository } from './repositories/unit-favorite.repository.js';
import { MongooseModule } from '@nestjs/mongoose';
import { ModelNames } from '../common/data-access/index.js';
import { UnitFavoriteSchema } from './schemas/unit-favorite.schema.js';
import { AddUnitFavoriteUseCase } from './use-cases/add-unit-favorite.usecase.js';
import { FindUnitFavoritesUseCase } from './use-cases/find-unit-favorites.usecase.js';
import { RemoveUnitFavoriteUseCase } from './use-cases/remove-unit-favorite.usecase.js';
import { UnitsModule } from '../units/units.module.js';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: ModelNames.UNIT_FAVORITES, schema: UnitFavoriteSchema },
    ]),
    UnitsModule,
  ],
  providers: [
    UnitFavoritesService,
    UnitFavoriteRepository,
    AddUnitFavoriteUseCase,
    FindUnitFavoritesUseCase,
    RemoveUnitFavoriteUseCase,
  ],
  controllers: [UnitFavoritesController],
})
export class UnitFavoritesModule {}

import { Injectable } from '@nestjs/common';
import { BaseRepository, ModelNames } from '../../common/data-access/index.js';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { UnitFavorite } from '../schemas/unit-favorite.schema.js';

@Injectable()
export class UnitFavoriteRepository extends BaseRepository<UnitFavorite> {
  constructor(
    @InjectModel(ModelNames.UNIT_FAVORITES)
    private readonly unitFavoritesModel: Model<UnitFavorite>,
  ) {
    super(unitFavoritesModel);
  }
}

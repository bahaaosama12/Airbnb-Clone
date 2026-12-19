import { Injectable } from '@nestjs/common';
import { BaseRepository, ModelNames } from '../../common/data-access/index.js';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Unit } from '../schemas/unit.schema.js';

@Injectable()
export class UnitRepository extends BaseRepository<Unit> {
  constructor(
    @InjectModel(ModelNames.UNITS)
    private readonly unitModel: Model<Unit>,
  ) {
    super(unitModel);
  }
}

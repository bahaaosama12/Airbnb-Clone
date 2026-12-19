import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ModelNames } from '../../common/data-access/index.js';

@Schema({ timestamps: true })
export class UnitFavorite {
  @Prop({ required: true, ref: ModelNames.UNITS })
  unit: string;

  @Prop({ required: true, ref: ModelNames.USERS })
  user: string;
}

export const UnitFavoriteSchema = SchemaFactory.createForClass(UnitFavorite);

UnitFavoriteSchema.index({ unit: 1, user: 1 }, { unique: true });

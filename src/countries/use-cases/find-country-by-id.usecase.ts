import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Country } from '../schema/country.schema.js';
import { Model } from 'mongoose';
import { CountryResponseDto } from '../dtos/country-response.dto.js';
import { NotFoundException } from '../../common/errors-handling/custom-exception/not-found.exception.js';
import { plainToInstance } from 'class-transformer';

@Injectable()
export class FindCountryByIdUsecase {
  constructor(@InjectModel(Country.name) private readonly countryModel: Model<Country>) {}


  async execute(id: string): Promise<CountryResponseDto> {
    const country = await this.countryModel.findOne({
      _id: id,
      isDeleted: { $ne: true },
    });
    if (!country) throw new NotFoundException('Country not found');
    return plainToInstance(CountryResponseDto, country.toObject());
  }
  }
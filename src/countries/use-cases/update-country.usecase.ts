import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Country } from '../schema/country.schema.js';
import { Model } from 'mongoose';
import { CountryResponseDto } from '../dtos/country-response.dto.js';
import { BadRequestException } from '../../common/errors-handling/custom-exception/bad-request.exception.js';
import { plainToInstance } from 'class-transformer';
import { UpdateCountryDto } from '../dtos/update-country.dto.js';

@Injectable()
export class UpdateCountryUsecase {
  constructor(
    @InjectModel(Country.name) private readonly countryModel: Model<Country>,
  ) {}

  async execute(countryId: string, body: UpdateCountryDto): Promise<CountryResponseDto> {
    const country = await this.countryModel.findOne({
      _id: countryId,
      isDeleted: { $ne: true },
    });
    if (!country) throw new BadRequestException('Country not found');

  if(body?.name){
    const existingCountry = await this.countryModel.findOne({
      name: body.name,
      isDeleted: { $ne: true },
      _id: { $ne: countryId },
    });
    if (existingCountry)
      throw new BadRequestException('Country Name already exists');
  }

    const updatedCountry = await this.countryModel.findByIdAndUpdate(
      countryId,
      body,
      { returnDocument: 'after' }
    );
    return plainToInstance(CountryResponseDto, updatedCountry?.toObject());

  }
}

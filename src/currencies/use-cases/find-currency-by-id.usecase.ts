import { Injectable } from '@nestjs/common';
import { CurrencyResponseDto } from '../dtos/currency-response.dto.js';
import { NotFoundException } from '../../common/errors-handling/custom-exceptions/not-found.exception.js';
import { plainToInstance } from 'class-transformer';
import { CurrencyRepository } from '../repository/currency.repository.js';

@Injectable()
export class FindCurrencyByIdUsecase {
  constructor(private readonly currencyRepository: CurrencyRepository) {}

  async execute(id: string): Promise<CurrencyResponseDto> {
    const currency = await this.currencyRepository.findOne({
      _id: id,
      isDeleted: { $ne: true },
    });
    if (!currency) throw new NotFoundException('No currency found');

    return plainToInstance(CurrencyResponseDto, currency.toObject());
  }
}

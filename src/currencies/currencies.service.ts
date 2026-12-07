import { Injectable } from '@nestjs/common';
import { CreateCurrencyUsecase } from './use-cases/create-currency.usecase.js';
import { CreateCurrencyDto } from './dtos/create-currency.dto.js';
import { CurrencyResponseDto } from './dtos/currency-response.dto.js';
import { FindCurrencyByIdUsecase } from './use-cases/find-currency-by-id.usecase.js';
import { FindAllCurrenciesUsecase } from './use-cases/find-all-currencies.usecase.js';
import { SoftDeleteCurrencyUsecase } from './use-cases/soft-delete-currency.usecase.js';
import { UpdateCurrencyUsecase } from './use-cases/update-currency.usecase.js';
import { UpdateCurrencyDto } from './dtos/update-currency.dto.js';
import { FindAllDto } from './dtos/find-all.dto.js';
import { PaginatedResult } from '../common/data-access/index.js';

@Injectable()
export class CurrenciesService {
  constructor(
    private readonly createCurrencyUsecase: CreateCurrencyUsecase,
    private readonly findCurrencyByIdUsecase: FindCurrencyByIdUsecase,
    private readonly findAllCurrenciesUsecase: FindAllCurrenciesUsecase,
    private readonly softDeleteCurrencyUsecase: SoftDeleteCurrencyUsecase,
    private readonly updateCurrencyUsecase: UpdateCurrencyUsecase,
  ) {}

  async create(body: CreateCurrencyDto): Promise<CurrencyResponseDto> {
    return this.createCurrencyUsecase.execute(body);
  }

  async getCurrencyById(id: string): Promise<CurrencyResponseDto> {
    return this.findCurrencyByIdUsecase.execute(id);
  }

  async findAll(
    query: FindAllDto,
  ): Promise<PaginatedResult<CurrencyResponseDto>> {
    return this.findAllCurrenciesUsecase.execute(query);
  }

  async deleteById(id: string): Promise<void> {
    return this.softDeleteCurrencyUsecase.execute(id);
  }

  async updateById(
    id: string,
    body: UpdateCurrencyDto,
  ): Promise<CurrencyResponseDto> {
    return this.updateCurrencyUsecase.execute(id, body);
  }
}

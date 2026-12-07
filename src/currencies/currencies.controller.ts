import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { CurrenciesService } from './currencies.service.js';
import { CurrencyResponseDto } from './dtos/currency-response.dto.js';
import { CreateCurrencyDto } from './dtos/create-currency.dto.js';
import { CurrencyIdDto } from './dtos/currency-id.dto.js';
import { UpdateCurrencyDto } from './dtos/update-currency.dto.js';
import { FindAllDto } from './dtos/find-all.dto.js';
import { PaginatedResult } from '../common/data-access/index.js';

@Controller('currencies')
export class CurrenciesController {
  constructor(private readonly currenciesService: CurrenciesService) {}

  @Post()
  async create(@Body() body: CreateCurrencyDto): Promise<CurrencyResponseDto> {
    return this.currenciesService.create(body);
  }

  @Get('/:id')
  async getCurrencyById(
    @Param() param: CurrencyIdDto,
  ): Promise<CurrencyResponseDto> {
    return this.currenciesService.getCurrencyById(param.id);
  }

  @Get()
  async findAll(
    @Query() query: FindAllDto,
  ): Promise<PaginatedResult<CurrencyResponseDto>> {
    return this.currenciesService.findAll(query);
  }

  @Delete('/:id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteCurrencyById(@Param() param: CurrencyIdDto): Promise<void> {
    return this.currenciesService.deleteById(param.id);
  }

  @Patch('/:id')
  async update(
    @Param() param: CurrencyIdDto,
    @Body() body: UpdateCurrencyDto,
  ): Promise<CurrencyResponseDto> {
    return this.currenciesService.updateById(param.id, body);
  }
}

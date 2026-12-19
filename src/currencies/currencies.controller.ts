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
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CurrenciesService } from './currencies.service.js';
import { CurrencyResponseDto } from './dtos/currency-response.dto.js';
import { CreateCurrencyDto } from './dtos/create-currency.dto.js';
import { CurrencyIdDto } from './dtos/currency-id.dto.js';
import { UpdateCurrencyDto } from './dtos/update-currency.dto.js';
import { FindAllDto } from './dtos/find-all.dto.js';
import { PaginatedResult } from '../common/data-access/index.js';
import { API_TAGS } from '../common/swagger/index.js';
import {
  CreateCurrencySwagger,
  DeleteCurrencySwagger,
  FindAllCurrenciesSwagger,
  FindCurrencyByIdSwagger,
  UpdateCurrencySwagger,
} from './swagger/index.js';
import { Authorize } from '../auth/decorators/roles.decorator.js';
import { Roles } from '../common/constants/index.js';

@ApiTags(API_TAGS.CURRENCIES)
@ApiBearerAuth()
@Controller('currencies')
export class CurrenciesController {
  constructor(private readonly currenciesService: CurrenciesService) {}

  @CreateCurrencySwagger()
  @Authorize(Roles.SYSTEM_ADMIN)
  @Post()
  async create(@Body() body: CreateCurrencyDto): Promise<CurrencyResponseDto> {
    return this.currenciesService.create(body);
  }

  @FindCurrencyByIdSwagger()
  @Get('/:id')
  async getCurrencyById(
    @Param() param: CurrencyIdDto,
  ): Promise<CurrencyResponseDto> {
    return this.currenciesService.getCurrencyById(param.id);
  }

  @FindAllCurrenciesSwagger()
  @Get()
  async findAll(
    @Query() query: FindAllDto,
  ): Promise<PaginatedResult<CurrencyResponseDto>> {
    return this.currenciesService.findAll(query);
  }

  @DeleteCurrencySwagger()
  @Authorize(Roles.SYSTEM_ADMIN)
  @Delete('/:id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteCurrencyById(@Param() param: CurrencyIdDto): Promise<void> {
    return this.currenciesService.deleteById(param.id);
  }

  @UpdateCurrencySwagger()
  @Authorize(Roles.SYSTEM_ADMIN)
  @Patch('/:id')
  async update(
    @Param() param: CurrencyIdDto,
    @Body() body: UpdateCurrencyDto,
  ): Promise<CurrencyResponseDto> {
    return this.currenciesService.updateById(param.id, body);
  }
}

import {
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Query,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Authorize } from '../auth/decorators/roles.decorator.js';
import { Roles } from '../common/constants/index.js';
import {
  CurrentAccount,
  Principal,
} from '../auth/decorators/current-account.decorator.js';
import { UnitFavoritesService } from './unit-favorites.service.js';
import { FindUnitFavoritesDto } from './dtos/find-unit-favorites.dto.js';
import { PaginatedResult } from '../common/data-access/index.js';
import { UnitFavoriteResponseDto } from './dtos/unit-favorite-response.dto.js';
import { API_TAGS } from '../common/swagger/index.js';
import {
  AddUnitFavoriteSwagger,
  FindUnitFavoritesSwagger,
  RemoveUnitFavoriteSwagger,
} from './swagger/index.js';

@ApiTags(API_TAGS.UNIT_FAVORITES)
@ApiBearerAuth()
@Controller('unit-favorites')
@Authorize(Roles.USER)
export class UnitFavoritesController {
  constructor(private readonly unitFavoritesService: UnitFavoritesService) {}

  @AddUnitFavoriteSwagger()
  @Post('/:unitId')
  @HttpCode(HttpStatus.NO_CONTENT)
  async addFavorite(
    @Param('unitId') unitId: string,
    @CurrentAccount() principal: Principal,
  ): Promise<void> {
    return this.unitFavoritesService.addFavorite(unitId, principal.user);
  }

  @RemoveUnitFavoriteSwagger()
  @Delete('/:unitId')
  @HttpCode(HttpStatus.NO_CONTENT)
  async removeFavorite(
    @Param('unitId') unitId: string,
    @CurrentAccount() principal: Principal,
  ): Promise<void> {
    return this.unitFavoritesService.removeFavorite(unitId, principal.user);
  }

  @FindUnitFavoritesSwagger()
  @Get()
  async getFavorites(
    @Query() query: FindUnitFavoritesDto,
    @CurrentAccount() principal: Principal,
  ): Promise<PaginatedResult<UnitFavoriteResponseDto>> {
    return this.unitFavoritesService.getFavorites(query, principal.user);
  }
}

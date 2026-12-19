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

@Controller('unit-favorites')
@Authorize(Roles.USER)
export class UnitFavoritesController {
  constructor(private readonly unitFavoritesService: UnitFavoritesService) {}

  @Post('/:unitId')
  @HttpCode(HttpStatus.NO_CONTENT)
  async addFavorite(
    @Param('unitId') unitId: string,
    @CurrentAccount() principal: Principal,
  ): Promise<void> {
    return this.unitFavoritesService.addFavorite(unitId, principal.user);
  }

  @Delete('/:unitId')
  @HttpCode(HttpStatus.NO_CONTENT)
  async removeFavorite(
    @Param('unitId') unitId: string,
    @CurrentAccount() principal: Principal,
  ): Promise<void> {
    return this.unitFavoritesService.removeFavorite(unitId, principal.user);
  }

  @Get()
  async getFavorites(
    @Query() query: FindUnitFavoritesDto,
    @CurrentAccount() principal: Principal,
  ): Promise<PaginatedResult<UnitFavoriteResponseDto>> {
    return this.unitFavoritesService.getFavorites(query, principal.user);
  }
}

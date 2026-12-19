import { Injectable } from '@nestjs/common';
import { CurrentUserData } from '../auth/interfaces/principal.interface.js';
import { FindUnitFavoritesDto } from './dtos/find-unit-favorites.dto.js';
import { RemoveUnitFavoriteUseCase } from './use-cases/remove-unit-favorite.usecase.js';
import { AddUnitFavoriteUseCase } from './use-cases/add-unit-favorite.usecase.js';
import { FindUnitFavoritesUseCase } from './use-cases/find-unit-favorites.usecase.js';
import { PaginatedResult } from '../common/data-access/index.js';
import { UnitFavoriteResponseDto } from './dtos/unit-favorite-response.dto.js';

@Injectable()
export class UnitFavoritesService {
  constructor(
    private readonly addUnitFavoriteUseCase: AddUnitFavoriteUseCase,
    private readonly removeUnitFavoriteUseCase: RemoveUnitFavoriteUseCase,
    private readonly findUnitFavoritesUseCase: FindUnitFavoritesUseCase,
  ) {}

  async addFavorite(unitId: string, user: CurrentUserData): Promise<void> {
    return this.addUnitFavoriteUseCase.execute(unitId, user);
  }

  async removeFavorite(unitId: string, user: CurrentUserData): Promise<void> {
    return this.removeUnitFavoriteUseCase.execute(unitId, user);
  }

  async getFavorites(
    query: FindUnitFavoritesDto,
    user: CurrentUserData,
  ): Promise<PaginatedResult<UnitFavoriteResponseDto>> {
    return this.findUnitFavoritesUseCase.execute(query, user);
  }
}

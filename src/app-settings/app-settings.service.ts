import { Injectable } from '@nestjs/common';
import { UpsertAppSettingsUseCase } from './usecases/upsert-app-settings.usecase.js';
import { UpsertAppSettingsDto } from './dtos/upsert-app-settings.dto.js';
import { AppSettingsResponseDto } from './dtos/app-settings-response.dto.js';
import { FindAppSettingsUseCase } from './usecases/find-app-settings.usecase.js';

@Injectable()
export class AppSettingsService {
  constructor(
    private readonly upsertAppSettingsUseCase: UpsertAppSettingsUseCase,
    private readonly findAppSettingsUseCase: FindAppSettingsUseCase,
  ) {}

  async upsert(body: UpsertAppSettingsDto): Promise<AppSettingsResponseDto> {
    return this.upsertAppSettingsUseCase.execute(body);
  }

  async find(): Promise<AppSettingsResponseDto> {
    return this.findAppSettingsUseCase.execute();
  }
}

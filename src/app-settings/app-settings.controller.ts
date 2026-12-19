import { Body, Controller, Get, Put } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { AppSettingsService } from './app-settings.service.js';
import { UpsertAppSettingsDto } from './dtos/upsert-app-settings.dto.js';
import { API_TAGS } from '../common/swagger/index.js';
import { Roles } from '../common/constants/index.js';
import { Authorize } from '../auth/decorators/roles.decorator.js';
import { FindAppSettingsSwagger, UpsertAppSettingsSwagger } from './swagger/index.js';

@ApiTags(API_TAGS.APP_SETTINGS)
@ApiBearerAuth()
@Controller('app-settings')
export class AppSettingsController {
  constructor(private readonly appSettingsService: AppSettingsService) {}

  @UpsertAppSettingsSwagger()
  @Put()
  @Authorize(Roles.SYSTEM_ADMIN)
  async upsertAppSettings(
    @Body() body: UpsertAppSettingsDto,
  ): Promise<UpsertAppSettingsDto> {
    return this.appSettingsService.upsert(body);
  }

  @FindAppSettingsSwagger()
  @Get()
  async findAppSettings(): Promise<UpsertAppSettingsDto> {
    return this.appSettingsService.find();
  }
}

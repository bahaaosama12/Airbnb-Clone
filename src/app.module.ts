import { Module } from '@nestjs/common';
import { CustomExceptionFilter } from './common/errors-handling/filters/custom-exception.filter.js';
import { APP_FILTER } from '@nestjs/core';
import { CoreModule } from './core.module.js';
import { UsersModule } from './users/users.module.js';
import { AuthModule } from './auth/auth.module.js';

@Module({
  imports: [CoreModule, UsersModule, AuthModule,],
  providers: [{provide: APP_FILTER,
    useClass: CustomExceptionFilter}],
})
export class AppModule {}

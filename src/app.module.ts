import { Module } from '@nestjs/common';
import { CoreModule } from './core.module.js';
import { UsersModule } from './users/users.module.js';
import { AuthModule } from './auth/auth.module.js';
import { CountriesModule } from './countries/countries.module.js';
import { CitiesModule } from './cities/cities.module.js';

@Module({
  imports: [CoreModule, UsersModule, AuthModule, CountriesModule, CitiesModule,]
})
export class AppModule {}

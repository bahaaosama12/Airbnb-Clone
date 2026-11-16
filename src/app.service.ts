import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { EnvironmentInterface } from './common/configuration/enviroment.interface.js';

@Injectable()
export class AppService {
  constructor(private readonly configService: ConfigService<EnvironmentInterface>) {}

  getHello(): string {
    console.log('PORT IS:', this.configService.getOrThrow('PORT'));
    
    return 'Hello World!';
  }
}

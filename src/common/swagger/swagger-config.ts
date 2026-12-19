import { INestApplication, Logger } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { API_TAGS } from './constant.js';

export class SwaggerConfig {
  static setup(app: INestApplication): void {
    const config = new DocumentBuilder()
      .setTitle('Airbnb Clone API')
      .setDescription('This is the apis for airbnb clone')
      .setVersion('1.0')
      .addBearerAuth()
      .addTag(API_TAGS.OTP)
      .addTag(API_TAGS.FORGET_PASSWORD)
      .addTag(API_TAGS.AUTH)
      .addTag(API_TAGS.COUNTRIES)
      .addTag(API_TAGS.CITIES)
      .addTag(API_TAGS.CURRENCIES)
      .addTag(API_TAGS.UNIT_CATEGORIES)
      .addTag(API_TAGS.APP_SETTINGS)
      .addTag(API_TAGS.UNITS)
      .addTag(API_TAGS.UNIT_FAVORITES)
      .addTag(API_TAGS.BOOKINGS)
      .addTag(API_TAGS.MAIL)
      .build();

    const documentFactory = () => SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('api/docs', app, documentFactory, {
      swaggerOptions: {
        filter: true,
        displayRequestDuration: true,
      },
    });
  }
}

import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
} from '@nestjs/common';
import { Response } from 'express';
import { I18nContext, I18nService, I18nValidationException } from 'nestjs-i18n';
import { BaseCustomException } from '../custom-exceptions/base-custome-exception.js';
import { formatInputValidationErrors } from '../input-validation/format-input-validation-errors.js';

@Catch()
export class CustomExceptionFilter implements ExceptionFilter {
  constructor(private readonly i18nService: I18nService) {}

  private translate(message: string, lang: string): string {
    const price = message.match(
      /^Cost per can not be less than min price: (.+)$/,
    );
    const unit = message.match(/^Unit with id (.+) not found$/);
    if (price)
      return this.i18nService.translate('errors.minimum_unit_price', {
        lang,
        args: { price: price[1] },
      });
    if (unit)
      return this.i18nService.translate('errors.unit_id_not_found', {
        lang,
        args: { id: unit[1] },
      });
    const key = message
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '_')
      .replace(/^_|_$/g, '');
    const translated = this.i18nService.translate('errors.' + key, { lang });
    return typeof translated === 'string' && translated !== 'errors.' + key
      ? translated
      : message;
  }

  catch(exception: unknown, host: ArgumentsHost) {
    const response = host.switchToHttp().getResponse<Response>();
    const lang = I18nContext.current(host)?.lang || 'en';
    if (exception instanceof BaseCustomException) {
      const errors = exception.formatError().map((error) => ({
        ...error,
        message: this.translate(error.message, lang),
      }));
      return response.status(exception.status).send({ error: errors });
    }
    if (exception instanceof I18nValidationException) {
      const errors = formatInputValidationErrors(
        exception.errors,
        this.i18nService,
        host,
      );
      return response.status(400).send({ error: errors });
    }
    if (exception instanceof HttpException) {
      return response.status(exception.getStatus()).send({
        error: [{ message: this.translate(exception.message, lang) }],
      });
    }
    console.error(exception);
    return response.status(500).json({
      error: [{ message: this.translate('Internal server error', lang) }],
    });
  }
}

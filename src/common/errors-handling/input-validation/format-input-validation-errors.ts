import { ValidationError } from 'class-validator';
import { ErrorResponseInterface } from '../error-response.interface.js';
import { I18nContext, I18nService } from 'nestjs-i18n';
import { ArgumentsHost } from '@nestjs/common';

export function formatInputValidationErrors(
  errors: ValidationError[],
  i18n: I18nService,
  host: ArgumentsHost,
): ErrorResponseInterface[] {
  const lang = I18nContext.current(host)?.lang || 'en';
  const format = (
    error: ValidationError,
    parent = '',
  ): ErrorResponseInterface[] => {
    const field = parent ? parent + '.' + error.property : error.property;
    const messages = Object.entries(error.constraints || {}).map(
      ([constraint, message]) => {
        const key = 'validation.' + constraint;
        const value = message.match(/-?\d+(?:\.\d+)?(?=\D*$)/)?.[0] || '';
        const translated = i18n.translate(key, {
          lang,
          args: { property: field, value },
        });
        return {
          field,
          message:
            typeof translated === 'string' && translated !== key
              ? translated
              : message,
        };
      },
    );
    return [
      ...messages,
      ...(error.children || []).flatMap((child) => format(child, field)),
    ];
  };
  return errors.flatMap((error) => format(error));
}

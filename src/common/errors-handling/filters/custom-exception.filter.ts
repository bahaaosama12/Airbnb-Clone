import { ArgumentsHost, Catch, ExceptionFilter } from "@nestjs/common";
import { BaseCustomException } from "../custom-exceptions/base-custome-exception.js";
import{Response} from "express";
import { I18nValidationException } from 'nestjs-i18n';
import { formatInputValidationErrors } from '../input-validation/format-input-validation-errors.js';
import { I18nService } from 'nestjs-i18n';
@Catch()
export class CustomExceptionFilter implements ExceptionFilter {
  constructor(private readonly i18nService: I18nService) {}

    catch(exception: any, host: ArgumentsHost) {
const response = host.switchToHttp().getResponse<Response>();
//Handle custom exception that inherit from BaseCustomException
if (exception instanceof BaseCustomException) {
    return response.status(exception.status).send({
        error: exception.formatError(),
    });
}
//handle input validation exception from class-validator and nestjs-i18n
if (exception instanceof I18nValidationException) {
  const formatedErrors = formatInputValidationErrors(
    exception.errors,
    this.i18nService,
    host,
  );
  return response.status(400).send({
    error: formatedErrors,
  });
}
//unknown exception
      console.error(exception);
response.status(500).json({
    error: [{
        message: 'Internal server error',
    }]
})
    }
}
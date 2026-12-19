import { applyDecorators } from '@nestjs/common';
import { ApiOperation, ApiQuery, ApiResponse } from '@nestjs/swagger';
import { CountryResponseDto } from '../dtos/country-response.dto.js';

export function FindAllCountriesSwagger() {
  return applyDecorators(
    ApiOperation({
      summary: 'Get all countries',
      description: 'Retrieve a paginated list of countries',
    }),
    ApiQuery({ name: 'page', required: false, type: Number }),
    ApiQuery({ name: 'limit', required: false, type: Number }),
    ApiQuery({ name: 'ignoreLimit', required: false, type: Boolean }),
    ApiQuery({ name: 'name', required: false, type: String }),
    ApiQuery({ name: 'countryCode', required: false, type: String }),
    ApiResponse({ status: 200, type: [CountryResponseDto] }),
    ApiResponse({
      status: 500,
      description: 'Internal server error',
      schema: {
        type: 'object',
        properties: {
          errors: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                message: { type: 'string', example: 'Internal server error' },
              },
              required: ['message'],
            },
          },
        },
        required: ['errors'],
      },
    }),
  );
}

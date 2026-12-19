import { applyDecorators } from '@nestjs/common';
import { ApiBody, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { SendOtpDto } from '../dtos/send-otp.dto.js';

export function SendOtpSwagger() {
  return applyDecorators(
    ApiOperation({
      summary: 'Send OTP',
      description: 'Send an OTP code to the provided email address.',
    }),
    ApiBody({ type: SendOtpDto }),
    ApiResponse({ status: 204, description: 'OTP sent successfully' }),
    ApiResponse({
      status: 400,
      description: 'Bad Request - Validation or sending errors',
    }),
    ApiResponse({ status: 500, description: 'Internal server error' }),
  );
}

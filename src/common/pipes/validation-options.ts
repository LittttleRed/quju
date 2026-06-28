import { BadRequestException, ValidationPipe } from '@nestjs/common';

import { ERROR_CODES } from '../constants/error-codes';

export const buildGlobalValidationPipe = (): ValidationPipe =>
  new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
    transformOptions: {
      enableImplicitConversion: false,
    },
    exceptionFactory: (errors) =>
      new BadRequestException({
        code: ERROR_CODES.COMMON.VALIDATION_FAILED,
        message: 'Request validation failed',
        details: errors.map((error) => ({
          field: error.property,
          constraints: error.constraints,
        })),
      }),
  });

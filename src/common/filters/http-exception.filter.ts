import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import type { Response } from 'express';

import { ERROR_CODES } from '../constants/error-codes';
import type { ApiErrorResponse } from '../dto/api-response.dto';
import type { RequestWithUser } from '../interfaces/request-with-user.interface';

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<RequestWithUser>();

    const status =
      exception instanceof HttpException ? exception.getStatus() : HttpStatus.INTERNAL_SERVER_ERROR;

    const requestId = request.requestId ?? request.header('x-request-id') ?? randomUUID();
    const timestamp = new Date().toISOString();

    let code = this.mapCodeByStatus(status);
    let message = 'Internal server error';
    let details: unknown;

    if (exception instanceof HttpException) {
      const payload = exception.getResponse();

      if (typeof payload === 'string') {
        message = payload;
      } else if (typeof payload === 'object' && payload !== null) {
        const normalized = payload as {
          code?: string;
          message?: string | string[];
          details?: unknown;
          error?: string;
        };

        code = normalized.code ?? code;
        message = Array.isArray(normalized.message)
          ? normalized.message.join('; ')
          : (normalized.message ?? normalized.error ?? message);
        details = normalized.details;
      }
    }

    const errorResponse: ApiErrorResponse = {
      success: false,
      code,
      message,
      details,
      timestamp,
      requestId,
      path: request.originalUrl,
    };

    response.status(status).json(errorResponse);
  }

  private mapCodeByStatus(status: HttpStatus): string {
    switch (status) {
      case HttpStatus.BAD_REQUEST:
        return ERROR_CODES.COMMON.VALIDATION_FAILED;
      case HttpStatus.UNAUTHORIZED:
        return ERROR_CODES.COMMON.UNAUTHORIZED;
      case HttpStatus.FORBIDDEN:
        return ERROR_CODES.COMMON.FORBIDDEN;
      case HttpStatus.NOT_FOUND:
        return ERROR_CODES.COMMON.RESOURCE_NOT_FOUND;
      case HttpStatus.CONFLICT:
        return ERROR_CODES.COMMON.CONFLICT;
      default:
        return ERROR_CODES.COMMON.INTERNAL_SERVER_ERROR;
    }
  }
}

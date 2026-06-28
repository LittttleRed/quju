import { HttpException, type HttpStatus } from '@nestjs/common';

import type { ErrorCode } from '../constants/error-codes';

export class AppException extends HttpException {
  constructor(status: HttpStatus, code: ErrorCode, message: string, details?: unknown) {
    super(
      {
        code,
        message,
        details,
      },
      status,
    );
  }
}

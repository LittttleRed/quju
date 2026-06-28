import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { map, type Observable } from 'rxjs';

import { SUCCESS_CODE } from '../constants/error-codes';
import type { ApiSuccessResponse } from '../dto/api-response.dto';
import type { RequestWithUser } from '../interfaces/request-with-user.interface';

@Injectable()
export class ResponseInterceptor<T> implements NestInterceptor<T, ApiSuccessResponse<T>> {
  intercept(context: ExecutionContext, next: CallHandler<T>): Observable<ApiSuccessResponse<T>> {
    const httpContext = context.switchToHttp();
    const request = httpContext.getRequest<RequestWithUser>();

    const requestId = request.header('x-request-id') ?? randomUUID();
    request.requestId = requestId;

    return next.handle().pipe(
      map((data) => ({
        success: true,
        code: SUCCESS_CODE,
        message: 'OK',
        data,
        timestamp: new Date().toISOString(),
        requestId,
      })),
    );
  }
}

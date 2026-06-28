import { Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

import { ERROR_CODES } from '../../../common/constants/error-codes';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  handleRequest<TUser>(
    err: unknown,
    user: TUser,
    info?: Error | { message?: string; name?: string } | string,
  ): TUser {
    if (user) {
      return user;
    }

    if (err instanceof UnauthorizedException) {
      throw err;
    }

    throw new UnauthorizedException(this.mapUnauthorizedInfo(info));
  }

  private mapUnauthorizedInfo(info?: Error | { message?: string; name?: string } | string): {
    code: string;
    message: string;
  } {
    const normalized =
      typeof info === 'string'
        ? { message: info }
        : {
            message: info?.message,
            name: info?.name,
          };

    if (normalized.message === 'No auth token') {
      return {
        code: ERROR_CODES.AUTH.ACCESS_TOKEN_MISSING,
        message: 'Access token is missing',
      };
    }

    if (normalized.name === 'TokenExpiredError' || normalized.message === 'jwt expired') {
      return {
        code: ERROR_CODES.AUTH.ACCESS_TOKEN_EXPIRED,
        message: 'Access token has expired',
      };
    }

    return {
      code: ERROR_CODES.AUTH.ACCESS_TOKEN_INVALID,
      message: 'Access token is invalid',
    };
  }
}

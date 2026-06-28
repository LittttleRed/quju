import { UnauthorizedException } from '@nestjs/common';

import { ERROR_CODES } from '../../../common/constants/error-codes';
import { JwtAuthGuard } from '../guards/jwt-auth.guard';

describe('JwtAuthGuard', () => {
  let guard: JwtAuthGuard;

  beforeEach(() => {
    guard = new JwtAuthGuard();
  });

  it('should throw AUTH_002 when token is missing', () => {
    try {
      guard.handleRequest(null, null, {
        message: 'No auth token',
      });
      fail('Expected UnauthorizedException');
    } catch (error) {
      expect(error).toBeInstanceOf(UnauthorizedException);
      expect((error as UnauthorizedException).getResponse()).toEqual(
        expect.objectContaining({
          code: ERROR_CODES.AUTH.ACCESS_TOKEN_MISSING,
        }),
      );
    }
  });

  it('should throw AUTH_004 when token is expired', () => {
    try {
      guard.handleRequest(null, null, {
        name: 'TokenExpiredError',
        message: 'jwt expired',
      });
      fail('Expected UnauthorizedException');
    } catch (error) {
      expect(error).toBeInstanceOf(UnauthorizedException);
      expect((error as UnauthorizedException).getResponse()).toEqual(
        expect.objectContaining({
          code: ERROR_CODES.AUTH.ACCESS_TOKEN_EXPIRED,
        }),
      );
    }
  });

  it('should throw AUTH_003 when token is invalid', () => {
    try {
      guard.handleRequest(null, null, {
        name: 'JsonWebTokenError',
        message: 'invalid token',
      });
      fail('Expected UnauthorizedException');
    } catch (error) {
      expect(error).toBeInstanceOf(UnauthorizedException);
      expect((error as UnauthorizedException).getResponse()).toEqual(
        expect.objectContaining({
          code: ERROR_CODES.AUTH.ACCESS_TOKEN_INVALID,
        }),
      );
    }
  });
});

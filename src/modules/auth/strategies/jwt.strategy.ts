import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { Repository } from 'typeorm';

import { ERROR_CODES } from '../../../common/constants/error-codes';
import { UserStatus, UserEntity } from '../../user/entities/user.entity';
import type { AuthenticatedUser } from '../interfaces/authenticated-user.interface';

interface JwtPayload {
  sub: string;
  scope: 'user';
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    configService: ConfigService,
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configService.getOrThrow<string>('JWT_ACCESS_SECRET'),
    });
  }

  async validate(payload: JwtPayload): Promise<AuthenticatedUser> {
    const user = await this.userRepository.findOne({
      where: { id: payload.sub },
      relations: {
        profile: true,
      },
    });

    if (!user || !user.profile) {
      throw new UnauthorizedException({
        code: ERROR_CODES.AUTH.ACCESS_TOKEN_INVALID,
        message: 'Access token is invalid',
      });
    }

    if (user.status === UserStatus.BANNED) {
      throw new UnauthorizedException({
        code: ERROR_CODES.AUTH.ACCOUNT_BANNED,
        message: 'Account has been banned',
      });
    }

    return {
      userId: user.id,
      email: user.email,
      role: user.role,
      status: user.status,
      profile: {
        nickname: user.profile.nickname,
        avatarUrl: user.profile.avatarUrl,
        gender: user.profile.gender,
        birthday: user.profile.birthday,
        bio: user.profile.bio,
        interestTags: user.profile.interestTags,
      },
    };
  }
}

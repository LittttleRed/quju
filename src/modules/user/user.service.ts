import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { ERROR_CODES } from '../../common/constants/error-codes';
import type { AuthenticatedUser } from '../auth/interfaces/authenticated-user.interface';
import { UserProfileEntity } from './entities/user-profile.entity';
import { UserEntity } from './entities/user.entity';
import { UpdateCurrentUserDto } from './dto/update-current-user.dto';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
    @InjectRepository(UserProfileEntity)
    private readonly userProfileRepository: Repository<UserProfileEntity>,
  ) {}

  async getCurrentUser(userId: string): Promise<AuthenticatedUser> {
    const user = await this.userRepository.findOne({
      where: { id: userId },
      relations: { profile: true },
    });

    if (!user?.profile) {
      throw new NotFoundException({
        code: ERROR_CODES.USER.USER_NOT_FOUND,
        message: 'User does not exist',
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

  async updateCurrentUser(userId: string, dto: UpdateCurrentUserDto): Promise<AuthenticatedUser> {
    const user = await this.userRepository.findOne({
      where: { id: userId },
      relations: { profile: true },
    });

    if (!user?.profile) {
      throw new NotFoundException({
        code: ERROR_CODES.USER.USER_NOT_FOUND,
        message: 'User does not exist',
      });
    }

    if (dto.nickname && dto.nickname !== user.profile.nickname) {
      const duplicatedNickname = await this.userProfileRepository.findOne({
        where: { nickname: dto.nickname },
      });

      if (duplicatedNickname && duplicatedNickname.userId !== userId) {
        throw new ConflictException({
          code: ERROR_CODES.USER.NICKNAME_ALREADY_TAKEN,
          message: 'Nickname has already been taken',
        });
      }
    }

    const mergedProfile = this.userProfileRepository.merge(user.profile, dto);
    await this.userProfileRepository.save(mergedProfile);

    return this.getCurrentUser(userId);
  }
}

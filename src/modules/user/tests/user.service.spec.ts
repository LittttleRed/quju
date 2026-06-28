import { ConflictException, NotFoundException } from '@nestjs/common';
import { Test, type TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import type { Repository } from 'typeorm';

import { ERROR_CODES } from '../../../common/constants/error-codes';
import { UserProfileEntity, UserGender } from '../entities/user-profile.entity';
import { UserEntity, UserRole, UserStatus } from '../entities/user.entity';
import { UserService } from '../user.service';

type MockRepository<T extends object> = Partial<Record<keyof Repository<T>, jest.Mock>>;

describe('UserService', () => {
  let service: UserService;
  let userRepository: MockRepository<UserEntity>;
  let userProfileRepository: MockRepository<UserProfileEntity>;

  beforeEach(async () => {
    userRepository = {
      findOne: jest.fn(),
    };
    userProfileRepository = {
      findOne: jest.fn(),
      merge: jest.fn((target, source) => ({ ...target, ...source })),
      save: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UserService,
        {
          provide: getRepositoryToken(UserEntity),
          useValue: userRepository,
        },
        {
          provide: getRepositoryToken(UserProfileEntity),
          useValue: userProfileRepository,
        },
      ],
    }).compile();

    service = module.get(UserService);
  });

  it('should throw when current user does not exist', async () => {
    (userRepository.findOne as jest.Mock).mockResolvedValue(null);

    await expect(service.getCurrentUser('missing-user')).rejects.toBeInstanceOf(NotFoundException);
  });

  it('should reject duplicated nickname on update', async () => {
    (userRepository.findOne as jest.Mock).mockResolvedValue({
      id: 'user-1',
      email: 'user@example.com',
      role: UserRole.PERSONAL,
      status: UserStatus.ACTIVE,
      profile: {
        userId: 'user-1',
        nickname: 'old-nickname',
        avatarUrl: null,
        gender: UserGender.UNKNOWN,
        birthday: null,
        bio: null,
        interestTags: null,
      },
    });
    (userProfileRepository.findOne as jest.Mock).mockResolvedValue({
      userId: 'user-2',
      nickname: 'new-nickname',
    });

    try {
      await service.updateCurrentUser('user-1', {
        nickname: 'new-nickname',
      });
      fail('Expected ConflictException');
    } catch (error) {
      expect(error).toBeInstanceOf(ConflictException);
      expect((error as ConflictException).getResponse()).toEqual(
        expect.objectContaining({
          code: ERROR_CODES.USER.NICKNAME_ALREADY_TAKEN,
        }),
      );
    }
  });
});

import type { UserGender } from '../../user/entities/user-profile.entity';
import type { UserRole, UserStatus } from '../../user/entities/user.entity';

export interface AuthenticatedUser {
  userId: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  profile: {
    nickname: string;
    avatarUrl: string | null;
    gender: UserGender;
    birthday: string | null;
    bio: string | null;
    interestTags: string[] | null;
  };
}

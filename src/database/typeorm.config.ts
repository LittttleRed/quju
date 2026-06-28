import { join } from 'node:path';
import type { TypeOrmModuleOptions } from '@nestjs/typeorm';
import type { DataSourceOptions } from 'typeorm';

import { ActivityRegistrationEntity } from '../modules/activity/entities/activity-registration.entity';
import { ActivityAuditRecordEntity } from '../modules/activity/entities/activity-audit-record.entity';
import { ActivityCheckinEntity } from '../modules/activity/entities/activity-checkin.entity';
import { ActivityReviewEntity } from '../modules/activity/entities/activity-review.entity';
import { ActivitySummaryEntity } from '../modules/activity/entities/activity-summary.entity';
import { ActivityEntity } from '../modules/activity/entities/activity.entity';
import { AdminCredentialEntity } from '../modules/admin/entities/admin-credential.entity';
import { AdminEntity } from '../modules/admin/entities/admin.entity';
import { FriendRemarkEntity } from '../modules/social/entities/friend-remark.entity';
import { FriendshipEntity } from '../modules/social/entities/friendship.entity';
import { TeamJoinRequestEntity } from '../modules/social/entities/team-join-request.entity';
import { TeamMemberEntity } from '../modules/social/entities/team-member.entity';
import { TeamEntity } from '../modules/social/entities/team.entity';
import { MerchantProfileEntity } from '../modules/user/entities/merchant-profile.entity';
import { MerchantVerificationApplicationEntity } from '../modules/user/entities/merchant-verification-application.entity';
import { UserProfileEntity } from '../modules/user/entities/user-profile.entity';
import { UserEntity } from '../modules/user/entities/user.entity';

const entities = [
  UserEntity,
  UserProfileEntity,
  MerchantProfileEntity,
  MerchantVerificationApplicationEntity,
  AdminEntity,
  AdminCredentialEntity,
  ActivityEntity,
  ActivityAuditRecordEntity,
  ActivityRegistrationEntity,
  ActivityCheckinEntity,
  ActivityReviewEntity,
  ActivitySummaryEntity,
  TeamEntity,
  TeamMemberEntity,
  TeamJoinRequestEntity,
  FriendshipEntity,
  FriendRemarkEntity,
];

export const buildTypeOrmOptions = (
  env: NodeJS.ProcessEnv,
): TypeOrmModuleOptions & DataSourceOptions => ({
  type: 'mysql',
  host: env.MYSQL_HOST,
  port: Number(env.MYSQL_PORT),
  username: env.MYSQL_USERNAME,
  password: env.MYSQL_PASSWORD,
  database: env.MYSQL_DATABASE,
  entities,
  migrations: [join(__dirname, 'migrations/*{.ts,.js}')],
  synchronize: false,
  timezone: 'Z',
  logging: env.NODE_ENV === 'development',
});

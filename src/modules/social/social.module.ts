import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { SocialController } from './social.controller';
import { FriendRemarkEntity } from './entities/friend-remark.entity';
import { FriendshipEntity } from './entities/friendship.entity';
import { TeamJoinRequestEntity } from './entities/team-join-request.entity';
import { TeamMemberEntity } from './entities/team-member.entity';
import { TeamEntity } from './entities/team.entity';
import { SocialService } from './social.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      TeamEntity,
      TeamMemberEntity,
      TeamJoinRequestEntity,
      FriendshipEntity,
      FriendRemarkEntity,
    ]),
  ],
  controllers: [SocialController],
  providers: [SocialService],
  exports: [SocialService],
})
export class SocialModule {}

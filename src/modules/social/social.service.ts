import { Injectable } from '@nestjs/common';

import { SocialTemplateQueryDto } from './dto/social-template-query.dto';

@Injectable()
export class SocialService {
  getTemplate(dto: SocialTemplateQueryDto) {
    return {
      module: 'social',
      ownerSuggestion: '好友 / 社群模块组',
      query: dto,
      recommendedResources: [
        'teams',
        'team_members',
        'team_join_requests',
        'friendships',
        'friend_remarks',
      ],
      suggestedEndpoints: [
        'POST /api/v1/social/friendships',
        'GET /api/v1/social/friendships',
        'POST /api/v1/social/teams',
        'GET /api/v1/social/teams',
        'POST /api/v1/social/teams/:teamId/join-requests',
      ],
      status: 'placeholder',
    };
  }
}

import { Injectable } from '@nestjs/common';

import { ActivityTemplateQueryDto } from './dto/activity-template-query.dto';

@Injectable()
export class ActivityService {
  getTemplate(dto: ActivityTemplateQueryDto) {
    return {
      module: 'activity',
      ownerSuggestion: '活动模块组',
      query: dto,
      recommendedResources: [
        'activities',
        'activity_registrations',
        'activity_audit_records',
        'activity_checkins',
        'activity_reviews',
        'activity_summaries',
      ],
      suggestedEndpoints: [
        'POST /api/v1/activities',
        'GET /api/v1/activities',
        'GET /api/v1/activities/:activityId',
        'POST /api/v1/activities/:activityId/registrations',
        'POST /api/v1/activities/:activityId/checkins',
      ],
      status: 'placeholder',
    };
  }
}

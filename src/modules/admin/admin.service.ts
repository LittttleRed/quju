import { Injectable } from '@nestjs/common';

import { AdminTemplateQueryDto } from './dto/admin-template-query.dto';

@Injectable()
export class AdminService {
  getTemplate(dto: AdminTemplateQueryDto) {
    return {
      module: 'admin',
      ownerSuggestion: '后台管理模块组',
      query: dto,
      recommendedResources: [
        'admins',
        'admin_credentials',
        'merchant_verification_applications',
        'activities',
        'teams',
        'users',
      ],
      suggestedEndpoints: [
        'POST /api/v1/admin/auth/login',
        'GET /api/v1/admin/users',
        'PATCH /api/v1/admin/users/:userId/status',
        'GET /api/v1/admin/activities',
        'PATCH /api/v1/admin/merchant-verification-applications/:applicationId',
      ],
      status: 'placeholder',
    };
  }
}

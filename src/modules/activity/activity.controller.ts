import { Controller, Get, Query } from '@nestjs/common';

import { ActivityTemplateQueryDto } from './dto/activity-template-query.dto';
import { ActivityService } from './activity.service';

@Controller('activities')
export class ActivityController {
  constructor(private readonly activityService: ActivityService) {}

  @Get('template')
  getTemplate(@Query() dto: ActivityTemplateQueryDto) {
    return this.activityService.getTemplate(dto);
  }
}

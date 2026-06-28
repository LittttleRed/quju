import { Controller, Get, Query } from '@nestjs/common';

import { SocialTemplateQueryDto } from './dto/social-template-query.dto';
import { SocialService } from './social.service';

@Controller('social')
export class SocialController {
  constructor(private readonly socialService: SocialService) {}

  @Get('template')
  getTemplate(@Query() dto: SocialTemplateQueryDto) {
    return this.socialService.getTemplate(dto);
  }
}

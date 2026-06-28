import { Controller, Get, Query } from '@nestjs/common';

import { AdminTemplateQueryDto } from './dto/admin-template-query.dto';
import { AdminService } from './admin.service';

@Controller('admin')
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Get('template')
  getTemplate(@Query() dto: AdminTemplateQueryDto) {
    return this.adminService.getTemplate(dto);
  }
}

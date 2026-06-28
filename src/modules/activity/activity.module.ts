import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { ActivityController } from './activity.controller';
import { ActivityRegistrationEntity } from './entities/activity-registration.entity';
import { ActivityAuditRecordEntity } from './entities/activity-audit-record.entity';
import { ActivityCheckinEntity } from './entities/activity-checkin.entity';
import { ActivityReviewEntity } from './entities/activity-review.entity';
import { ActivitySummaryEntity } from './entities/activity-summary.entity';
import { ActivityEntity } from './entities/activity.entity';
import { ActivityService } from './activity.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      ActivityEntity,
      ActivityAuditRecordEntity,
      ActivityRegistrationEntity,
      ActivityCheckinEntity,
      ActivityReviewEntity,
      ActivitySummaryEntity,
    ]),
  ],
  controllers: [ActivityController],
  providers: [ActivityService],
  exports: [ActivityService],
})
export class ActivityModule {}

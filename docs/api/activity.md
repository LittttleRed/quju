# Activity Placeholder API

当前阶段用于给活动模块组统一目录、DTO 风格和接口路径命名，不代表最终业务实现。

## 已提供占位接口

- `GET /api/v1/activities/template`

## 建议首批正式接口

- `POST /api/v1/activities`
- `GET /api/v1/activities`
- `GET /api/v1/activities/:activityId`
- `POST /api/v1/activities/:activityId/registrations`
- `POST /api/v1/activities/:activityId/checkins`

## 首批重点表

- `activities`
- `activity_audit_records`
- `activity_registrations`
- `activity_checkins`
- `activity_reviews`
- `activity_summaries`

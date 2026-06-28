# Admin Placeholder API

当前阶段用于给后台管理模块组统一目录、DTO 风格和接口路径命名，不代表最终业务实现。

## 已提供占位接口

- `GET /api/v1/admin/template`

## 建议首批正式接口

- `POST /api/v1/admin/auth/login`
- `GET /api/v1/admin/users`
- `PATCH /api/v1/admin/users/:userId/status`
- `GET /api/v1/admin/activities`
- `PATCH /api/v1/admin/merchant-verification-applications/:applicationId`

## 首批重点表

- `admins`
- `admin_credentials`
- `users`
- `activities`
- `teams`
- `merchant_verification_applications`

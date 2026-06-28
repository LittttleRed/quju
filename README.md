# 趣聚平台后端脚手架

基于 `NestJS + TypeScript` 的单体后端服务，面向课程实践中的多人并行开发。当前仓库优先解决四件事：

- 统一目录结构，保证不同组员和不同 AI 都能直接落代码
- 统一鉴权、当前用户读取、响应格式和错误码
- 统一 `MySQL + MinIO + Docker` 本地开发环境
- 统一后端基础表、测试要求和协作文档

相关文档：

- [AGENT.md](./AGENT.md)
- [frontend.md](./frontend.md)
- [docs/api/activity.md](./docs/api/activity.md)
- [docs/api/social.md](./docs/api/social.md)
- [docs/api/admin.md](./docs/api/admin.md)

## 技术栈

- 运行时：`Node.js 22`
- 框架：`NestJS 11`
- 语言：`TypeScript`
- ORM：`TypeORM`
- 数据库：`MySQL 8.4`
- 对象存储：`MinIO`
- 鉴权：`JWT Bearer Token`
- 测试：`Jest`

## 目录结构

```text
.
├─ docker/
│  └─ mysql/init/                # MySQL 初始化建表 SQL，作为数据库结构事实来源
├─ docs/                         # 原始需求与课程材料
├─ src/
│  ├─ common/                    # 全局公共能力：错误码、过滤器、拦截器、装饰器、校验
│  ├─ config/                    # 环境变量校验
│  ├─ database/                  # TypeORM DataSource 与 migrations
│  ├─ modules/
│  │  ├─ activity/               # 活动模块骨架
│  │  ├─ admin/                  # 后台管理模块骨架
│  │  ├─ auth/                   # JWT、登录注册、当前用户身份读取
│  │  ├─ social/                 # 好友 / 社群模块骨架
│  │  ├─ storage/                # MinIO/S3 访问封装
│  │  └─ user/                   # 用户资料、当前用户信息读取与更新
│  ├─ app.module.ts
│  └─ main.ts
├─ .env.example
├─ docker-compose.yml
├─ frontend.md
├─ AGENT.md
└─ README.md
```

## 已落地的基础能力

- `GET /api/v1/system/health`
- `GET /api/v1/users/me`
- `PATCH /api/v1/users/me`

## 统一规范

### 命名规范

- 文件名统一 `kebab-case`
- 类名 / 枚举名统一 `PascalCase`
- 变量 / 方法统一 `camelCase`
- 数据库表名统一 `snake_case` 复数名词
- 数据库字段统一 `snake_case`
- TypeORM `@Entity` / `@Column` / `@JoinColumn` 涉及数据库对象名时，必须显式声明 `name: 'snake_case'`
- DTO 文件统一 `*.dto.ts`
- Entity 文件统一 `*.entity.ts`
- Service 文件统一 `*.service.ts`
- Controller 路径统一使用复数资源名，例如 `users`, `activities`

### 时间规范

- 后端统一使用 `UTC`
- 数据库存储统一 `TIMESTAMP` / `DATE`
- 接口对外统一返回 ISO 8601 时间字符串

### 删除规范

- 当前项目不做软删除
- 删除即物理删除，是否允许删除由业务层自行判断

### 数据库规范

- 当前数据库仅为最初版本，用于本地初始化和空库启动
- 并行开发阶段以 `src/database/migrations/*.ts` 作为数据库结构演进记录
- 如果接口或需求涉及数据库结构变更，必须新增 migration，而不是直接手改线上/本地库
- `docker/mysql/init/001-schema.sql` 保留当前稳定基线快照,不允许修改
- 已合并的 migration 不允许改写，只能追加新的 migration
- 当前项目不使用数据库外键
- 本地开发数据库统一使用 `root` 账号，不额外创建应用用户
- 关联完整性由业务层校验、唯一键和索引共同保证

### 鉴权规范

- 认证头统一：`Authorization: Bearer <access_token>`
- 当前用户读取统一：`@CurrentUser()`
- JWT 最小 claims：
  - `sub`: 用户 ID
  - `scope`: 固定为 `user`

### 响应规范

成功响应：

```json
{
  "success": true,
  "code": "COMMON_000",
  "message": "OK",
  "data": {},
  "timestamp": "2026-06-27T09:00:00.000Z",
  "requestId": "8d366f4e-c4a8-4aa1-997f-cba9c83213d9"
}
```

失败响应：

```json
{
  "success": false,
  "code": "AUTH_003",
  "message": "Access token is invalid",
  "details": null,
  "timestamp": "2026-06-27T09:00:00.000Z",
  "requestId": "8d366f4e-c4a8-4aa1-997f-cba9c83213d9",
  "path": "/api/v1/users/me"
}
```

### 错误码规范

错误码统一使用 `<DOMAIN>_<3位序号>`：

- `COMMON_*`：通用错误
- `AUTH_*`：鉴权与登录注册
- `USER_*`：用户模块
- `ACTIVITY_*`：活动模块
- `SOCIAL_*`：好友 / 社群模块
- `ADMIN_*`：后台管理模块
- `STORAGE_*`：文件 / 对象存储

当前已定义的高频错误码：

- `COMMON_000`：成功
- `COMMON_400`：请求校验失败
- `COMMON_401`：未认证
- `COMMON_403`：无权限
- `COMMON_404`：资源不存在
- `COMMON_409`：资源冲突
- `COMMON_500`：服务器内部错误
- `AUTH_002`：Token 缺失
- `AUTH_003`：Token 无效
- `AUTH_004`：Token 过期
- `AUTH_005`：账号已被封禁
- `USER_001`：用户不存在
- `USER_002`：昵称已被占用

## 本地开发

### 1. 安装依赖

```bash
npm install
```

### 2. 准备环境变量

```bash
cp .env.example .env
```

Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

### 3. 启动基础设施

```bash
npm run docker:up
```

### 4. 执行 migration

```bash
npm run migration:run
```

### 5. 启动服务

```bash
npm run start:dev
```

### 6. 生成开发 Token

脚手架默认只保留“通过 Token 识别当前用户”的最小能力，不再内置注册 / 登录接口。

首次启动本地 MySQL 时会自动写入两个开发用户：

- `0b4f0f8f-6f7f-4b9a -a4fb-8f72dfb94c01`：普通用户 `dev-user@quju.local`
- `dbf5d1b7-a3af-4f42 -a3bb-a4cbcc2ce9b2`：商家用户 `merchant-dev@quju.local`

生成默认开发用户 Token：

```bash
npm run auth:token
```

为指定用户生成 Token：

```bash
npm run auth:token -- --userId dbf5d1b7-a3af -4f42-a3bb-a4cbcc2ce9b2
```

## 默认开发库重建流程

当本地 MySQL 结构、测试数据或初始化脚本需要整体重置时，统一执行下面这套流程：

```bash
docker compose down
docker volume rm code_mysql-data
docker compose up -d
npm run migration:run
```

说明：

- 只重建 MySQL 数据卷，不删除 `MinIO` 数据卷
- 本地开发数据库统一使用 `root` 账号
- 首次建库结构来自 `docker/mysql/init/001-schema.sql`
- 迁移用于校准当前开发库到仓库最新结构

## Docker 组件说明

### MySQL

- 容器名：`quju-mysql`
- 端口：`3306`
- 初始化脚本位置：`docker/mysql/init`

### MinIO

- 容器名：`quju-minio`
- API 端口：`9000`
- Console 端口：`9001`
- 默认 Bucket：`quju-uploads`

## 管理员说明

- 当前仓库已初始化 `admins` 与 `admin_credentials` 表结构
- 本地初始化脚本会写入默认管理员数据，供后续后台模块联调使用
- 当前仅提供 `admin` 模块最小模板与占位接口文档，还没有开放管理员登录接口

## 测试与质量检查

```bash
npm run lint
npm test
npm run build
```

规则：

- `service` 逻辑层改动必须同步维护单元测试
- 集成测试后续补充，当前不要求所有模块都具备 e2e

## 数据库说明

当前已初始化的核心表：

- `users`
- `user_profiles`
- `merchant_profiles`
- `merchant_verification_applications`
- `admins`
- `admin_credentials`
- `activities`
- `activity_audit_records`
- `activity_registrations`
- `activity_checkins`
- `activity_reviews`
- `activity_summaries`
- `teams`
- `team_members`
- `team_join_requests`
- `friendships`
- `friend_remarks`

数据库创建方式有两套：

- 本地 Docker 首次启动：使用 `docker/mysql/init/*.sql`
- 应用层迁移：使用 `src/database/migrations/*.ts`

其中：

- `docker/mysql/init/001-schema.sql` 用于空库初始化与当前稳定基线快照
- `src/database/migrations/*.ts` 用于多人并行开发时的结构演进
- 日常改库请新增 migration,并使用中文注释说明原因,说明务必不要修改sql文件

## 部署说明

开发环境部署顺序：

1. 配置 `.env`
2. 执行 `docker compose up -d`
3. 执行 `npm run migration:run`
4. 执行 `npm run build`
5. 执行 `npm run start:prod`

生产环境建议：

- 将 `JWT_ACCESS_SECRET` 改为高强度随机值
- MySQL 和 MinIO 使用独立持久化卷
- MinIO 账号密码不要使用默认值
- 反向代理层统一转发到 `APP_HOST:APP_PORT`

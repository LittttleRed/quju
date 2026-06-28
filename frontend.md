# frontend 联调约定

这份文档给前端直接使用。目标是先把开发 Token、当前用户读取、统一响应结构和时间约定说清楚，避免前后端各自猜。

## 基础约定

- Base URL：`http://localhost:3000`
- API Prefix：`/api/v1`
- 所有请求与响应统一使用 `JSON`
- 所有时间字段按 `UTC ISO 8601` 处理

示例：

- `2026-06-27T09:00:00.000Z`

前端展示时再转本地时区，不要假设后端返回本地时间。

## 鉴权方案

后端当前使用 `JWT Bearer Token`，但脚手架阶段不提供注册 / 登录接口。

本地联调统一使用开发 Token：

```bash
npm run auth:token
```

如果要为指定用户生成 Token：

```bash
npm run auth:token -- --userId dbf5d1b7- a3af-4f42-a3bb-a4cbcc2ce9b2
```

默认开发用户：

- `0b4f0f8f-6f7f-4b9a-a4fb- 8f72dfb94c01`：普通用户 `dev-user@quju.local`
- `dbf5d1b7-a3af-4f42-a3bb- a4cbcc2ce9b2`：商家用户 `merchant-dev@quju.local`

前端拿到 `accessToken` 后，后续请求在 Header 中附带：

```http
Authorization: Bearer <accessToken>
```

如果接口返回：

- `COMMON_401`
- `AUTH_002`
- `AUTH_003`
- `AUTH_004`

前端应视为当前 Token 失效，需要重新生成开发 Token。

身份由 JWT 决定

- 当前用户是谁，以服务端解析 `accessToken` 后的结果为准
- 需要“当前登录用户资料”的页面，统一调用 `GET /api/v1/users/me`

## 当前最小可用接口

### 1. 获取当前用户资料

`GET /api/v1/users/me`

请求头：

```http
Authorization: Bearer <accessToken>
```

用途：

- 进入“我的资料”页面
- 刷新当前用户资料
- 页面重载后重新读取当前资料

成功响应 `data`：

```json
{
  "userId": "uuid",
  "email": "dev-user@quju.local",
  "role": "personal",
  "status": "active",
  "profile": {
    "nickname": "dev-user",
    "avatarUrl": null,
    "gender": "unknown",
    "birthday": null,
    "bio": "Default local development user",
    "interestTags": ["citywalk", "movie"]
  }
}
```

### 2. 更新当前用户资料

`PATCH /api/v1/users/me`

请求体字段均为可选：

```json
{
  "avatarUrl": "https://example.com/avatar.png",
  "nickname": "new-nickname",
  "gender": "female",
  "birthday": "2003-05-20",
  "bio": "hello",
  "interestTags": ["citywalk", "movie"]
}
```

## 统一响应结构

### 成功

```json
{
  "success": true,
  "code": "COMMON_000",
  "message": "OK",
  "data": {},
  "timestamp": "2026-06-27T09:00:00.000Z",
  "requestId": "uuid"
}
```

### 失败

```json
{
  "success": false,
  "code": "AUTH_003",
  "message": "Access token is invalid",
  "details": null,
  "timestamp": "2026-06-27T09:00:00.000Z",
  "requestId": "uuid",
  "path": "/api/v1/users/me"
}
```

前端处理建议：

- 优先读取 `code`
- `message` 用于直接提示或兜底提示
- `details` 主要用于表单校验错误展开

## 关键错误码

- `COMMON_400`：请求参数校验失败
- `COMMON_401`：未认证
- `COMMON_403`：无权限
- `COMMON_404`：资源不存在
- `COMMON_409`：资源冲突
- `AUTH_002`：Token 缺失
- `AUTH_003`：Token 无效
- `AUTH_004`：Token 过期
- `AUTH_005`：账号被封禁
- `USER_001`：用户不存在
- `USER_002`：昵称重复

## 文件上传约定

对象存储使用 `MinIO`，但前端当前阶段不要直接上传到 MinIO。

当前约定：

- 文件上传入口后续由后端统一提供
- 前端把后端返回的文件 URL 当成普通字符串使用
- `avatarUrl` 字段只保存后端认可的可访问 URL

也就是说，前端现在不需要关心 MinIO SDK，不需要直传。

## 前端状态管理建议

- 本地缓存 `accessToken`
- 应用初始化后调用 `GET /api/v1/users/me`
- 用户资料页使用 `GET /api/v1/users/me`
- 修改资料成功后，用接口返回结果覆盖本地当前用户状态

## 当前未定项

以下内容后续会继续补，但前端当前不需要阻塞：

- 正式登录 / 注册流程
- 刷新 token 机制
- 文件上传正式接口
- 管理员端登录接口
- 活动 / 社群完整接口设计

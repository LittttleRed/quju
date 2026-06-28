# AGENT 协作规范

本文件写给两类协作者：

- 组员本人
- 组员正在使用的 AI 编码助手

目标只有一个：任何人进入仓库后，都按同一套目录、接口规范、测试要求和返回格式工作，不再各写一套。

## 工作入口

开始任何开发前，先读：

1. `README.md`
2. 本文件 `AGENT.md`
3. 如涉及前端联调，再读 `frontend.md`

## 目录边界

按模块工作，不要跨模块堆代码。

- `src/modules/auth`
  - 只放登录、注册、JWT、守卫、策略、当前身份读取
- `src/modules/user`
  - 只放用户资料、当前用户信息查询与修改
- `src/modules/activity`
  - 只放活动业务
- `src/modules/social`
  - 只放好友、关注、小队、聊天相关业务
- `src/modules/admin`
  - 只放后台管理业务
- `src/modules/storage`
  - 只放对象存储接入
- `src/common`
  - 只放可复用的全局公共能力，不要塞业务逻辑
- `src/database`
  - 只放 migration、DataSource、数据库初始化相关代码

## 必须遵守的代码规范

### 命名

- 文件名：`kebab-case`
- 类名：`PascalCase`
- 方法名 / 变量名：`camelCase`
- 表名 / 字段名：`snake_case`
- TypeORM 装饰器映射数据库名时必须显式写 `name: 'snake_case'`
- DTO：`*.dto.ts`
- Entity：`*.entity.ts`
- Controller：`*.controller.ts`
- Service：`*.service.ts`
- 测试文件：`*.spec.ts`

### 后端约束

- 所有时间按 `UTC` 处理
- 不做软删除
- 当前数据库仅为最初版本，用于本地初始化和空库启动
- 如果你的接口或需求涉及数据库结构变更，必须使用 migration
- 并行开发阶段以 `src/database/migrations/*.ts` 作为数据库结构演进记录
- `docker/mysql/init/001-schema.sql` 只保留当前稳定基线快照，不作为日常并行改库入口
- 已合并的 migration 不允许改写，只能追加新的 migration
- 尽可能把改表范围控制在自己负责的模块内，降低冲突概率
- 当前项目不使用数据库外键
- Controller 不写复杂业务，业务逻辑放在 Service
- DTO 必须做参数校验
- 错误必须走统一错误码
- 成功响应必须走统一响应包裹
- 新增模块时先补目录，再补最小测试

### 数据库协作约束

- 当前数据库仅为最初版本，不代表最终完整结构
- 组员可以根据实际模块需求调整数据库，但结构调整必须通过 migration 提交
- 不要在并行开发阶段频繁手改 `docker/mysql/init/001-schema.sql`
- 新增 migration 前，先确认是否会影响其他模块表结构
- 跨模块改表前，先说明变更意图，再落 migration
- 破坏性变更优先走兼容式两阶段：先新增，再迁移，再删除旧结构
- 保持 `snake_case`、无外键、显式索引、业务层维护关联完整性

### 代码风格统一规范

- 所有提交默认先执行 `npm run format`、`npm run lint`、`npm run build`、`npm test`
- 格式风格统一交给 `Prettier + ESLint`，不要保留个人排版习惯
- import 保持三段顺序：第三方依赖、项目内绝对/相对路径、空行分隔
- 错误处理统一使用项目错误码和统一响应格式，不要在各模块自造一套 message/shape
- 注释只写“为什么这样做”或“这里的边界条件”，不要写解释性废话
- 新增代码时优先模仿仓库现有同类文件的结构，而不是重新发明写法

### 鉴权约束

- 用户身份校验统一走 `Authorization: Bearer <token>`
- 读取当前用户统一使用 `@CurrentUser()`
- 不允许手写解析 JWT 的重复逻辑
- 如果接口要求“自己只能操作自己”，默认用当前 token 中的 `sub` 作为唯一真实身份来源

## 错误码规范

格式固定：`<DOMAIN>_<3位序号>`

域前缀固定如下：

- `COMMON`
- `AUTH`
- `USER`
- `ACTIVITY`
- `SOCIAL`
- `ADMIN`
- `STORAGE`

新增错误码时必须：

1. 放进 `src/common/constants/error-codes.ts`
2. 保持语义唯一
3. 不要复用已有错误码表达不同错误

## 接口规范

### 成功响应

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

### 失败响应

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

## 测试要求

- `service` 改动必须同步改单元测试
- 新增 Service 时至少补 1 个成功用例和 1 个失败用例
- 改接口行为时，测试要覆盖新的业务分支
- 当前阶段先不强制补 e2e，但不要写死未来无法集成测试的结构

## AI 协作者输出要求

如果你是 AI，并且在这个仓库里提交改动，你的回复必须至少包含以下内容：

1. 你改了什么
2. 改了哪些文件
3. 如果改了接口，列出：
   - 路径
   - 方法
   - 请求体
   - 响应体
   - 错误码
4. 你补了哪些测试
5. 哪些内容没有验证

不要只返回“已完成”。

## AI 协作者禁止事项

- 不要无关重构
- 不要跨模块移动文件，除非任务明确要求
- 不要引入第二套响应格式
- 不要引入第二套错误码风格
- 不要绕过 DTO 校验
- 不要新增软删除字段
- 不要把本应在 Service 的逻辑塞进 Controller
- 不要修改别人模块的命名规范

## 新增接口时的最低交付清单

新增任何正式接口时，至少同时提交：

1. DTO
2. Controller
3. Service
4. 必要的 Entity 或 migration
5. 单元测试
6. 若影响前端联调，则同步更新 `frontend.md`

## 当前已固定的最小身份接口

- `GET /api/v1/users/me`
- `PATCH /api/v1/users/me`

所有组员和 AI 必须默认这套接口表达“我是谁”和“如何读取当前用户”。
当前脚手架不内置注册 / 登录流程，本地联调统一通过开发 Token 进入受保护接口。

# Social Placeholder API

当前阶段用于给好友 / 社群模块组统一目录、DTO 风格和接口路径命名，不代表最终业务实现。

## 已提供占位接口

- `GET /api/v1/social/template`

## 建议首批正式接口

- `POST /api/v1/social/friendships`
- `GET /api/v1/social/friendships`
- `POST /api/v1/social/teams`
- `GET /api/v1/social/teams`
- `POST /api/v1/social/teams/:teamId/join-requests`

## 首批重点表

- `teams`
- `team_members`
- `team_join_requests`
- `friendships`
- `friend_remarks`
